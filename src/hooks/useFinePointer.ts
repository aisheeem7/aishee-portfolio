import { useEffect, useState } from 'react'

const query = '(hover: hover) and (pointer: fine)'

/** True only on devices with a precise hovering pointer (mouse/trackpad). */
export function useFinePointer() {
  const [fine, setFine] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setFine(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return fine
}
