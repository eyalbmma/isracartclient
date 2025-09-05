type TextFieldProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'email' | 'password'
  required?: boolean
}

export function TextField(props: TextFieldProps) {
  return (
    <label htmlFor={props.id} style={{ display: 'grid', gap: 4 }}>
      <span>{props.label}</span>
      <input
        id={props.id}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        type={props.type ?? 'text'}
        required={props.required}
        aria-required={props.required}
      />
    </label>
  )
}


