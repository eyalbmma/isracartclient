type Option = { value: string; label: string }

type SelectProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: Option[]
}

export function Select(props: SelectProps) {
  return (
    <label htmlFor={props.id} style={{ display: 'grid', gap: 4 }}>
      <span>{props.label}</span>
      <select
        id={props.id}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        aria-label={props.label}
      >
        {props.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}


