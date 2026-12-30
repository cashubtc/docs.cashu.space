import { forwardRef, Fragment, useEffect, useId, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { createAutocomplete } from '@algolia/autocomplete-core'
import { getAlgoliaResults } from '@algolia/autocomplete-preset-algolia'
import { Dialog } from '@headlessui/react'
import algoliasearch from 'algoliasearch/lite'
import { create } from 'zustand'

const appId = process.env.NEXT_PUBLIC_DOCSEARCH_APP_ID
const apiKey = process.env.NEXT_PUBLIC_DOCSEARCH_API_KEY
const indexName = process.env.NEXT_PUBLIC_DOCSEARCH_INDEX_NAME

// Local builds usually have no keys. Search then says so and sends nothing.
const searchClient =
  appId && apiKey && indexName ? algoliasearch(appId, apiKey) : null

export const useSearchStore = create((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}))

function useAutocomplete() {
  let id = useId()
  let router = useRouter()
  let [autocompleteState, setAutocompleteState] = useState({})
  let [hasFailed, setHasFailed] = useState(false)

  let [autocomplete] = useState(() =>
    createAutocomplete({
      id,
      placeholder: 'Search the docs',
      defaultActiveItemId: 0,
      onStateChange({ state }) {
        setAutocompleteState(state)
      },
      shouldPanelOpen({ state }) {
        return state.query !== ''
      },
      navigator: {
        navigate({ itemUrl }) {
          autocomplete.setIsOpen(true)
          router.push(itemUrl)
        },
      },
      getSources() {
        if (!searchClient) {
          return []
        }

        return [
          {
            sourceId: 'documentation',
            getItemInputValue({ item }) {
              return item.query
            },
            getItemUrl({ item }) {
              let url = new URL(item.url)
              return `${url.pathname}${url.hash}`
            },
            onSelect({ itemUrl }) {
              router.push(itemUrl)
            },
            getItems({ query }) {
              return getAlgoliaResults({
                searchClient: {
                  ...searchClient,
                  // A failed request shows a message instead of throwing.
                  async search(queries) {
                    try {
                      let response = await searchClient.search(queries)
                      setHasFailed(false)
                      return response
                    } catch {
                      setHasFailed(true)
                      return { results: queries.map(() => ({ hits: [] })) }
                    }
                  },
                },
                queries: [
                  {
                    query,
                    indexName,
                    params: {
                      hitsPerPage: 5,
                      highlightPreTag:
                        '<mark class="bg-transparent text-inherit underline underline-offset-2">',
                      highlightPostTag: '</mark>',
                    },
                  },
                ],
              })
            },
          },
        ]
      },
    })
  )

  return { autocomplete, autocompleteState, hasFailed }
}

function resolveResult(result) {
  let allLevels = Object.keys(result.hierarchy)
  let hierarchy = Object.entries(result._highlightResult.hierarchy).filter(
    ([, { value }]) => Boolean(value)
  )
  let levels = hierarchy.map(([level]) => level)

  let level =
    result.type === 'content'
      ? levels.pop()
      : levels
          .filter(
            (level) =>
              allLevels.indexOf(level) <= allLevels.indexOf(result.type)
          )
          .pop()

  return {
    titleHtml: result._highlightResult.hierarchy[level].value,
    hierarchyHtml: hierarchy
      .slice(0, levels.indexOf(level))
      .map(([, { value }]) => value),
  }
}

function SearchIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.5"
        d="M12.01 12a4.25 4.25 0 1 0-6.02-6 4.25 4.25 0 0 0 6.02 6Zm0 0 3.24 3.25"
      />
    </svg>
  )
}

function SearchResult({ result, autocomplete, collection }) {
  let id = useId()
  let { titleHtml, hierarchyHtml } = resolveResult(result)

  return (
    <li
      className="block cursor-pointer border-b border-hair px-4 py-3 last:border-b-0 aria-selected:bg-chalk"
      aria-labelledby={`${id}-hierarchy ${id}-title`}
      {...autocomplete.getItemProps({
        item: result,
        source: collection.source,
      })}
    >
      <div
        id={`${id}-title`}
        aria-hidden="true"
        className="text-sm font-medium text-ink"
        dangerouslySetInnerHTML={{ __html: titleHtml }}
      />
      {hierarchyHtml.length > 0 && (
        <div
          id={`${id}-hierarchy`}
          aria-hidden="true"
          className="mt-0.5 truncate text-xs text-body"
        >
          {hierarchyHtml.map((item, itemIndex, items) => (
            <Fragment key={itemIndex}>
              <span dangerouslySetInnerHTML={{ __html: item }} />
              <span
                className={itemIndex === items.length - 1 ? 'sr-only' : 'mx-2'}
              >
                /
              </span>
            </Fragment>
          ))}
        </div>
      )}
    </li>
  )
}

function Message({ children }) {
  return (
    <p role="status" className="break-words p-4 text-sm text-body">
      {children}
    </p>
  )
}

function SearchPanel({ autocomplete, autocompleteState, hasFailed }) {
  let { isOpen, query, collections } = autocompleteState

  if (!searchClient) {
    return (
      <div className="border-t border-hair">
        <Message>Search is not configured in this build.</Message>
      </div>
    )
  }

  if (!isOpen) {
    return null
  }

  let collection = collections[0]

  return (
    <div className="border-t border-hair" {...autocomplete.getPanelProps({})}>
      {hasFailed ? (
        <Message>Search is unavailable. Please try again later.</Message>
      ) : collection.items.length === 0 ? (
        <Message>
          Nothing found for <strong className="text-ink">{query}</strong>.
        </Message>
      ) : (
        <ul role="list" {...autocomplete.getListProps()}>
          {collection.items.map((result) => (
            <SearchResult
              key={result.objectID}
              result={result}
              autocomplete={autocomplete}
              collection={collection}
            />
          ))}
        </ul>
      )}
      <p className="flex items-center justify-end gap-2 border-t border-hair px-4 py-2 text-xs text-muted">
        Search by <AlgoliaLogo className="h-4 fill-current" />
      </p>
    </div>
  )
}

const SearchInput = forwardRef(function SearchInput(
  { autocomplete, autocompleteState, onClose },
  inputRef
) {
  let inputProps = autocomplete.getInputProps({})

  return (
    <div className="flex h-14 items-stretch">
      <label {...autocomplete.getLabelProps()} className="flex items-center">
        <span className="sr-only">Search the docs</span>
        <SearchIcon className="ml-4 h-5 w-5 text-muted" />
      </label>
      <input
        ref={inputRef}
        className="min-w-0 flex-auto appearance-none bg-transparent px-3 text-base text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        {...inputProps}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            // In Safari, closing the dialog with the escape key can sometimes cause the scroll position to jump to the
            // bottom of the page. This is a workaround for that until we can figure out a proper fix in Headless UI.
            document.activeElement?.blur()

            onClose()
          } else {
            inputProps.onKeyDown(event)
          }
        }}
      />
      {autocompleteState.status === 'stalled' && (
        <span role="status" className="self-center text-xs text-muted">
          Searching
        </span>
      )}
      <button
        type="button"
        onClick={onClose}
        className="focus-inset flex-none px-4 text-sm text-body transition-colors hover:text-ink"
      >
        Close
      </button>
    </div>
  )
})

function SearchDialog({ onClose }) {
  let router = useRouter()
  let inputRef = useRef()
  let { autocomplete, autocompleteState, hasFailed } = useAutocomplete()

  useEffect(() => {
    router.events.on('routeChangeStart', onClose)
    router.events.on('hashChangeStart', onClose)

    return () => {
      router.events.off('routeChangeStart', onClose)
      router.events.off('hashChangeStart', onClose)
    }
  }, [onClose, router])

  return (
    <Dialog
      open
      onClose={onClose}
      initialFocus={inputRef}
      aria-label="Search"
      className="fade-in fixed inset-0 z-50 overflow-y-auto bg-veil p-4 sm:px-6 sm:py-[15vh]"
    >
      <Dialog.Panel className="mx-auto max-w-xl border border-ink bg-paper">
        <div {...autocomplete.getRootProps({})}>
          <form
            {...autocomplete.getFormProps({ inputElement: inputRef.current })}
          >
            <SearchInput
              ref={inputRef}
              autocomplete={autocomplete}
              autocompleteState={autocompleteState}
              onClose={onClose}
            />
            <SearchPanel
              autocomplete={autocomplete}
              autocompleteState={autocompleteState}
              hasFailed={hasFailed}
            />
          </form>
        </div>
      </Dialog.Panel>
    </Dialog>
  )
}

function AlgoliaLogo(props) {
  return (
    <svg viewBox="0 0 71 16" role="img" aria-label="Algolia" {...props}>
      <path
        fillRule="evenodd"
        d="M34.98 8.81V.19a.189.189 0 0 0-.218-.186l-1.615.254a.19.19 0 0 0-.16.187l.006 8.741c0 .414 0 2.966 3.07 3.056a.19.19 0 0 0 .195-.19v-1.304a.187.187 0 0 0-.164-.187c-1.115-.128-1.115-1.522-1.115-1.75v-.002Z"
        clipRule="evenodd"
      />
      <path d="M61.605 3.352H59.98a.189.189 0 0 0-.189.189v8.514c0 .104.085.189.189.189h1.625a.189.189 0 0 0 .188-.19V3.542a.189.189 0 0 0-.188-.189Z" />
      <path
        fillRule="evenodd"
        d="M59.98 2.285h1.625a.189.189 0 0 0 .188-.189V.19a.189.189 0 0 0-.218-.187l-1.624.255a.189.189 0 0 0-.16.186v1.652c0 .104.085.189.189.189ZM57.172 8.81V.19a.189.189 0 0 0-.218-.186l-1.615.254a.19.19 0 0 0-.16.187l.006 8.741c0 .414 0 2.966 3.07 3.056a.19.19 0 0 0 .196-.19v-1.304a.187.187 0 0 0-.164-.187c-1.115-.128-1.115-1.522-1.115-1.75v-.002ZM52.946 4.568a3.628 3.628 0 0 0-1.304-.906 4.347 4.347 0 0 0-1.666-.315c-.601 0-1.157.101-1.662.315a3.822 3.822 0 0 0-1.304.906c-.367.39-.652.86-.856 1.408-.204.55-.296 1.196-.296 1.868 0 .671.103 1.18.306 1.734.204.554.484 1.027.846 1.42.361.39.795.691 1.3.91.504.218 1.283.33 1.676.335.392 0 1.177-.122 1.686-.335.51-.214.943-.52 1.305-.91.361-.393.641-.866.84-1.42.199-.555.295-1.063.295-1.734 0-.672-.107-1.318-.32-1.868a4.203 4.203 0 0 0-.846-1.408Zm-1.421 5.239c-.367.504-.882.758-1.539.758-.657 0-1.172-.25-1.539-.758-.367-.504-.55-1.088-.55-1.958 0-.86.178-1.573.545-2.076.367-.504.882-.752 1.538-.752.658 0 1.172.248 1.539.752.367.498.556 1.215.556 2.076 0 .87-.184 1.449-.55 1.958ZM29.35 3.352H27.77c-1.547 0-2.909.815-3.703 2.051a4.643 4.643 0 0 0-.736 2.519 4.611 4.611 0 0 0 1.949 3.783 2.574 2.574 0 0 0 1.542.428l.034-.002.084-.006.032-.004.088-.011.02-.003c1.052-.163 1.97-.986 2.268-2.01v1.85c0 .105.085.19.19.19h1.612a.189.189 0 0 0 .19-.19V3.541a.189.189 0 0 0-.19-.189H29.35Zm0 6.62c-.39.326-.896.448-1.435.484l-.016.002a1.68 1.68 0 0 1-.107.003c-1.352 0-2.468-1.149-2.468-2.54 0-.328.063-.64.173-.927.36-.932 1.241-1.591 2.274-1.591h1.578v4.57ZM69.009 3.352H67.43c-1.547 0-2.908.815-3.703 2.051a4.643 4.643 0 0 0-.736 2.519 4.611 4.611 0 0 0 1.949 3.783 2.575 2.575 0 0 0 1.542.428l.034-.002.084-.006.033-.004.087-.011.02-.003c1.053-.163 1.97-.986 2.269-2.01v1.85c0 .105.084.19.188.19h1.614a.189.189 0 0 0 .188-.19V3.541a.189.189 0 0 0-.188-.189h-1.802Zm0 6.62c-.39.326-.895.448-1.435.484l-.016.002a1.675 1.675 0 0 1-.107.003c-1.352 0-2.468-1.149-2.468-2.54 0-.328.063-.64.174-.927.359-.932 1.24-1.591 2.273-1.591h1.579v4.57ZM42.775 3.352h-1.578c-1.547 0-2.909.815-3.704 2.051a4.63 4.63 0 0 0-.735 2.519 4.6 4.6 0 0 0 1.65 3.555c.094.083.194.16.298.228a2.575 2.575 0 0 0 2.966-.08c.52-.37.924-.913 1.103-1.527v1.608h-.004v.354c0 .7-.182 1.225-.554 1.58-.372.354-.994.532-1.864.532-.356 0-.921-.02-1.491-.078a.19.19 0 0 0-.2.136l-.41 1.379a.19.19 0 0 0 .155.24c.688.1 1.36.15 1.748.15 1.565 0 2.725-.343 3.484-1.03.688-.621 1.061-1.564 1.127-2.832V3.54a.189.189 0 0 0-.19-.189h-1.801Zm0 2.051s.021 4.452 0 4.587c-.386.312-.867.435-1.391.47l-.016.001a1.751 1.751 0 0 1-.233 0c-1.293-.067-2.385-1.192-2.385-2.54 0-.327.063-.64.174-.927.359-.931 1.24-1.591 2.273-1.591h1.578Z"
        clipRule="evenodd"
      />
      <path d="M8.725.001C4.356.001.795 3.523.732 7.877c-.064 4.422 3.524 8.085 7.946 8.111a7.94 7.94 0 0 0 3.849-.96.187.187 0 0 0 .034-.305l-.748-.663a.528.528 0 0 0-.555-.094 6.461 6.461 0 0 1-2.614.513c-3.574-.043-6.46-3.016-6.404-6.59a6.493 6.493 0 0 1 6.485-6.38h6.485v11.527l-3.68-3.269a.271.271 0 0 0-.397.042 3.014 3.014 0 0 1-5.416-1.583 3.02 3.02 0 0 1 3.008-3.248 3.02 3.02 0 0 1 3.005 2.75.537.537 0 0 0 .176.356l.958.85a.187.187 0 0 0 .308-.106c.07-.37.094-.755.067-1.15a4.536 4.536 0 0 0-4.23-4.2A4.53 4.53 0 0 0 4.203 7.87c-.067 2.467 1.954 4.593 4.421 4.648a4.498 4.498 0 0 0 2.756-.863l4.808 4.262a.32.32 0 0 0 .531-.239V.304a.304.304 0 0 0-.303-.303h-7.69Z" />
    </svg>
  )
}

export function Search() {
  let { isOpen, open, close } = useSearchStore()
  let [modifierKey, setModifierKey] = useState()

  useEffect(() => {
    setModifierKey(
      /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform) ? '⌘' : 'Ctrl '
    )

    function onKeyDown(event) {
      if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        open()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <>
      <button
        type="button"
        aria-label="Search"
        onClick={open}
        className="focus-inset flex h-10 w-10 flex-none items-center justify-center gap-2 text-ink transition-colors hover:bg-chalk lg:mr-auto lg:h-9 lg:w-64 lg:justify-start lg:border lg:border-hair lg:px-2.5 lg:text-sm lg:text-muted lg:hover:text-ink"
      >
        <SearchIcon className="h-5 w-5" />
        <span className="hidden lg:inline">Search the docs</span>
        <kbd className="ml-auto hidden font-mono text-2xs lg:inline">
          {modifierKey}K
        </kbd>
      </button>
      {isOpen && <SearchDialog onClose={close} />}
    </>
  )
}
