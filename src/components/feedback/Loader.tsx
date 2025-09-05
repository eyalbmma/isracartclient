export function Loader(props: { label?: string }) {
  return (
    <div role="status" aria-live="polite" aria-busy="true" style={{ padding: 16 }}>
      <span className="spinner" aria-hidden="true" /> {props.label ?? 'Loading...'}
    </div>
  )
}


