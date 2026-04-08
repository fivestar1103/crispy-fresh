import { useState, useEffect, useCallback } from 'react'

let globalShow: (msg: string) => void = () => {}

export function toast(msg: string) {
  globalShow(msg)
}

export default function Toast() {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const [fading, setFading] = useState(false)

  const show = useCallback((msg: string) => {
    setMessage(msg)
    setVisible(true)
    setFading(false)
  }, [])

  useEffect(() => {
    globalShow = show
  }, [show])

  useEffect(() => {
    if (!visible) return
    const t1 = setTimeout(() => setFading(true), 1400)
    const t2 = setTimeout(() => {
      setVisible(false)
      setFading(false)
    }, 1800)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [visible, message])

  if (!visible) return null

  return (
    <div
      className="fixed bottom-28 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 bg-neutral-900 text-white text-sm font-medium rounded-full shadow-lg transition-opacity duration-400"
      style={{ opacity: fading ? 0 : 1 }}
    >
      {message}
    </div>
  )
}
