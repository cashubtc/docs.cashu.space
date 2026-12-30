import { mdxAnnotations } from 'mdx-annotations'
import { visit } from 'unist-util-visit'
import rehypeMdxTitle from 'rehype-mdx-title'
import shiki from 'shiki'
import { toString } from 'mdast-util-to-string'
import * as acorn from 'acorn'
import { slugifyWithCounter } from '@sindresorhus/slugify'

function rehypeParseCodeBlocks() {
  return (tree) => {
    visit(tree, 'element', (node, _nodeIndex, parentNode) => {
      if (node.tagName === 'code' && node.properties.className) {
        parentNode.properties.language = node.properties.className[0]?.replace(
          /^language-/,
          ''
        )
      }
    })
  }
}

let highlighter

function rehypeShiki() {
  return async (tree) => {
    highlighter =
      highlighter ?? (await shiki.getHighlighter({ theme: 'css-variables' }))

    visit(tree, 'element', (node) => {
      if (node.tagName === 'pre' && node.children[0]?.tagName === 'code') {
        let codeNode = node.children[0]
        let textNode = codeNode.children[0]

        node.properties.code = textNode.value

        // Also run without a language, because this is what escapes the code.
        let tokens = highlighter.codeToThemedTokens(
          textNode.value,
          node.properties.language ?? 'text'
        )

        textNode.value = shiki.renderToHtml(tokens, {
          elements: {
            pre: ({ children }) => children,
            code: ({ children }) => children,
            line: ({ children }) => `<span>${children}</span>`,
          },
        })
      }
    })
  }
}

// Ids for h2 headings and directory entries come first, then h3 headings, so
// that adding an h3 never changes an id that is already linked to.
function rehypeSlugify() {
  return (tree) => {
    let slugify = slugifyWithCounter()
    let used = new Set()

    visit(tree, 'element', (node) => {
      if (/^h[23]$/.test(node.tagName) && node.properties.id) {
        used.add(node.properties.id)
      }
    })

    function uniqueSlug(text) {
      let id = slugify(text)
      while (used.has(id)) {
        id = slugify(text)
      }
      used.add(id)
      return id
    }

    visit(tree, (node) => {
      if (node.tagName === 'h2' && !node.properties.id) {
        node.properties.id = slugify(toString(node))
        used.add(node.properties.id)
      }

      if (node.type === 'mdxJsxFlowElement' && node.name === 'Entry') {
        let get = (name) => node.attributes.find((attr) => attr.name === name)
        let name = get('name')?.value
        if (typeof name === 'string' && !get('id')) {
          node.attributes.push({
            type: 'mdxJsxAttribute',
            name: 'id',
            value: uniqueSlug(name),
          })
        }
      }
    })

    visit(tree, 'element', (node) => {
      if (node.tagName === 'h3' && !node.properties.id) {
        node.properties.id = uniqueSlug(toString(node))
      }
    })
  }
}

function rehypeAddMDXExports(getExports) {
  return (tree) => {
    let exports = Object.entries(getExports(tree))

    for (let [name, value] of exports) {
      for (let node of tree.children) {
        if (
          node.type === 'mdxjsEsm' &&
          new RegExp(`export\\s+const\\s+${name}\\s*=`).test(node.value)
        ) {
          return
        }
      }

      let exportStr = `export const ${name} = ${value}`

      tree.children.push({
        type: 'mdxjsEsm',
        value: exportStr,
        data: {
          estree: acorn.parse(exportStr, {
            sourceType: 'module',
            ecmaVersion: 'latest',
          }),
        },
      })
    }
  }
}

function getSections(node) {
  let sections = []

  for (let child of node.children ?? []) {
    if (child.type === 'element' && child.tagName === 'h2') {
      sections.push(`{
        title: ${JSON.stringify(toString(child))},
        id: ${JSON.stringify(child.properties.id)},
        ...${child.properties.annotation}
      }`)
    } else if (child.children) {
      sections.push(...getSections(child))
    }
  }

  return sections
}

export const rehypePlugins = [
  mdxAnnotations.rehype,
  rehypeParseCodeBlocks,
  rehypeShiki,
  rehypeSlugify,
  rehypeMdxTitle,
  [
    rehypeAddMDXExports,
    (tree) => ({
      sections: `[${getSections(tree).join()}]`,
    }),
  ],
]
