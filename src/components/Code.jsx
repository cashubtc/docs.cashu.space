import {
  Children,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { Tab } from '@headlessui/react'
import { create } from 'zustand'

import { Tag } from '@/components/Tag'

const languageNames = {
  js: 'JavaScript',
  ts: 'TypeScript',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  php: 'PHP',
  python: 'Python',
  py: 'Python',
  ruby: 'Ruby',
  rust: 'Rust',
  go: 'Go',
  json: 'JSON',
  bash: 'Shell',
  sh: 'Shell',
  shell: 'Shell',
}

function getPanelTitle({ title, language }) {
  return title ?? languageNames[language] ?? language ?? 'Code'
}

function CopyButton({ code }) {
  let [status, setStatus] = useState('idle')

  useEffect(() => {
    if (status !== 'idle') {
      let timeout = setTimeout(() => setStatus('idle'), 1500)
      return () => clearTimeout(timeout)
    }
  }, [status])

  async function copy() {
    try {
      await window.navigator.clipboard.writeText(code)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="focus-inset flex-none px-4 text-body transition-colors hover:bg-hair hover:text-ink"
    >
      <span aria-live="polite">
        {{ idle: 'Copy', copied: 'Copied', failed: 'Copy failed' }[status]}
      </span>
    </button>
  )
}

// The strip above the code: a title or tabs on the left, copy on the right.
function CodeGroupHeader({ title, children, selectedIndex = 0, ...props }) {
  let panels = Children.toArray(children)
  let hasTabs = panels.length > 1
  // A fenced block carries its own props; a lone one has them on the group.
  let panelProps = (panels[selectedIndex] ?? panels[0]).props
  let {
    tag = props.tag,
    label = props.label,
    code = props.code,
    language = props.language,
  } = panelProps

  return (
    <div className="flex min-h-[2.5rem] items-stretch justify-between gap-4 bg-plate-strip text-xs">
      <div className="flex min-w-0 flex-wrap items-center gap-x-4 pl-4 text-body">
        {tag && <Tag variant="small">{tag}</Tag>}
        {(title || !hasTabs) && (
          <span className="font-mono">
            {title ?? getPanelTitle({ title: panelProps.title, language })}
          </span>
        )}
        {label && <span className="font-mono">{label}</span>}
        {hasTabs && (
          <Tab.List className="flex self-stretch">
            {panels.map((panel, index) => (
              <Tab
                key={index}
                className="focus-inset min-h-[2.5rem] border-b border-transparent px-3 text-body transition-colors hover:text-ink aria-selected:border-ink aria-selected:text-ink"
              >
                {getPanelTitle(panel.props)}
              </Tab>
            ))}
          </Tab.List>
        )}
      </div>
      <CopyButton code={code} />
    </div>
  )
}

function CodePanel({ children }) {
  return (
    <pre
      tabIndex={0}
      className="focus-inset overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink"
    >
      {children}
    </pre>
  )
}

function CodeGroupPanels({ children }) {
  let hasTabs = Children.count(children) > 1

  if (hasTabs) {
    return (
      <Tab.Panels>
        {Children.map(children, (child) => (
          <Tab.Panel>
            <CodePanel>{child}</CodePanel>
          </Tab.Panel>
        ))}
      </Tab.Panels>
    )
  }

  return <CodePanel>{children}</CodePanel>
}

function usePreventLayoutShift() {
  let positionRef = useRef()
  let rafRef = useRef()

  useEffect(() => {
    return () => {
      window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return {
    positionRef,
    preventLayoutShift(callback) {
      let initialTop = positionRef.current.getBoundingClientRect().top

      callback()

      rafRef.current = window.requestAnimationFrame(() => {
        let newTop = positionRef.current.getBoundingClientRect().top
        window.scrollBy(0, newTop - initialTop)
      })
    },
  }
}

const usePreferredLanguageStore = create((set) => ({
  preferredLanguages: [],
  addPreferredLanguage: (language) =>
    set((state) => ({
      preferredLanguages: [
        ...state.preferredLanguages.filter(
          (preferredLanguage) => preferredLanguage !== language
        ),
        language,
      ],
    })),
}))

function useTabGroupProps(availableLanguages) {
  let { preferredLanguages, addPreferredLanguage } = usePreferredLanguageStore()
  let [selectedIndex, setSelectedIndex] = useState(0)
  let activeLanguage = [...availableLanguages].sort(
    (a, z) => preferredLanguages.indexOf(z) - preferredLanguages.indexOf(a)
  )[0]
  let languageIndex = availableLanguages.indexOf(activeLanguage)
  let newSelectedIndex = languageIndex === -1 ? selectedIndex : languageIndex
  if (newSelectedIndex !== selectedIndex) {
    setSelectedIndex(newSelectedIndex)
  }

  let { positionRef, preventLayoutShift } = usePreventLayoutShift()

  return {
    as: 'div',
    ref: positionRef,
    selectedIndex,
    onChange: (newSelectedIndex) => {
      preventLayoutShift(() =>
        addPreferredLanguage(availableLanguages[newSelectedIndex])
      )
    },
  }
}

const CodeGroupContext = createContext(false)

export function CodeGroup({ children, title, ...props }) {
  let languages = Children.map(children, (child) => getPanelTitle(child.props))
  let tabGroupProps = useTabGroupProps(languages)
  let hasTabs = Children.count(children) > 1
  let Container = hasTabs ? Tab.Group : 'div'
  let containerProps = hasTabs ? tabGroupProps : {}
  let headerProps = hasTabs
    ? { selectedIndex: tabGroupProps.selectedIndex }
    : {}

  return (
    <CodeGroupContext.Provider value={true}>
      <Container
        {...containerProps}
        className="on-plate not-prose wide my-6 border border-pane-edge bg-plate"
      >
        <CodeGroupHeader title={title} {...headerProps} {...props}>
          {children}
        </CodeGroupHeader>
        <CodeGroupPanels>{children}</CodeGroupPanels>
      </Container>
    </CodeGroupContext.Provider>
  )
}

export function Code({ children, ...props }) {
  let isGrouped = useContext(CodeGroupContext)

  if (isGrouped) {
    return <code {...props} dangerouslySetInnerHTML={{ __html: children }} />
  }

  return <code {...props}>{children}</code>
}

export function Pre({ children, ...props }) {
  let isGrouped = useContext(CodeGroupContext)

  if (isGrouped) {
    return children
  }

  return <CodeGroup {...props}>{children}</CodeGroup>
}
