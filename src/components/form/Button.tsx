type ButtonProps = {
  label: string
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  disabled?: boolean
  variant?: 'primary' | 'secondary'
}

export function Button(props: ButtonProps) {
  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-disabled={props.disabled}
      className={`btn ${props.variant ?? 'primary'}`}
      style={{ padding: '10px 14px', borderRadius: 8, fontWeight: 600 }}
    >
      {props.label}
    </button>
  )
}


