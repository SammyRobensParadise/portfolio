import { useEffect, useState } from 'react'

/**
 * Follows the theme on <body>, for things CSS can't restyle such as a canvas.
 * It starts light so the first render matches the server.
 */
export default function useDarkMode(): boolean {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const read = () => setDark(document.body.classList.contains('dark'))
    read()
    const observer = new MutationObserver(read)
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class']
    })
    return () => observer.disconnect()
  }, [])

  return dark
}
