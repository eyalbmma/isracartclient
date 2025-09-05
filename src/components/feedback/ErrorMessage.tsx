export function ErrorMessage(props: { message: string }) {
  return (
    <div role="alert" style={{ color: 'crimson', padding: 12 }}>
      {props.message}
    </div>
  )
}


