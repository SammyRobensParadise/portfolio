import React from 'react'

export default function CloseButton({
  onClick
}: {
  onClick: () => void
}): JSX.Element {
  return (
    <button
      type="button"
      aria-label="Close"
      onClick={onClick}
      className="absolute top-2 right-2 h-11 w-11 flex items-center justify-center text-cerulaen dark:text-off-white"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M3 3L17 17M17 3L3 17" stroke="currentColor" strokeWidth="2" />
      </svg>
    </button>
  )
}
