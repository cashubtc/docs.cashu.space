export function ModeToggle() {
  function toggleMode() {
    let isSystemDarkMode = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches
    let isDarkMode = document.documentElement.classList.toggle('dark')

    if (isDarkMode === isSystemDarkMode) {
      delete window.localStorage.isDarkMode
    } else {
      window.localStorage.isDarkMode = isDarkMode
    }
  }

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={toggleMode}
      className="focus-inset flex h-10 w-10 flex-none items-center justify-center text-muted transition-colors hover:bg-chalk hover:text-ink"
    >
      <svg viewBox="0 0 20 20" aria-hidden="true" className="h-[18px] w-[18px]">
        <circle
          cx="10"
          cy="10"
          r="7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M10 3a7 7 0 0 1 0 14Z" fill="currentColor" />
      </svg>
    </button>
  )
}
