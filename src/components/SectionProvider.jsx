import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react'
import { createStore, useStore } from 'zustand'

// A section is current once its heading is within this many pixels of the top.
const ACTIVE_OFFSET = 120

function createSectionStore(sections) {
  return createStore(() => ({ sections, activeSection: null }))
}

function useActiveSection(sectionStore) {
  let sections = useStore(sectionStore, (s) => s.sections)

  useEffect(() => {
    function update() {
      let atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
      let limit = atBottom ? window.innerHeight : ACTIVE_OFFSET
      let activeSection = null

      for (let { id } of sections) {
        let heading = document.getElementById(id)
        if (heading && heading.getBoundingClientRect().top <= limit) {
          activeSection = id
        }
      }

      sectionStore.setState({ activeSection })
    }

    let raf = window.requestAnimationFrame(update)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sectionStore, sections])
}

const SectionStoreContext = createContext()

const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect

export function SectionProvider({ sections, children }) {
  let [sectionStore] = useState(() => createSectionStore(sections))

  useActiveSection(sectionStore)

  useIsomorphicLayoutEffect(() => {
    sectionStore.setState({ sections })
  }, [sectionStore, sections])

  return (
    <SectionStoreContext.Provider value={sectionStore}>
      {children}
    </SectionStoreContext.Provider>
  )
}

export function useSectionStore(selector) {
  let store = useContext(SectionStoreContext)
  return useStore(store, selector)
}
