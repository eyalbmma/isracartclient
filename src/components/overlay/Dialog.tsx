import { ReactNode, useEffect, useRef } from 'react'

type DialogProps = {
  title: string
  isOpen: boolean
  onClose: () => void
  children: ReactNode
}

export function Dialog(props: DialogProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (props.isOpen) closeRef.current?.focus()
  }, [props.isOpen])

  if (!props.isOpen) return null
  return (
    <div role="dialog" aria-modal="true" aria-label={props.title} style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>{props.title}</h2>
        <button ref={closeRef} onClick={props.onClose} aria-label="Close dialog">
          ✕
        </button>
      </div>
      <div>{props.children}</div>
    </div>
  )
}


