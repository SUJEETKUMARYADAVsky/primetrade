function MessageBanner({ message, variant = 'success' }) {
  if (!message) {
    return null
  }

  return <div className={`banner ${variant}`}>{message}</div>
}

export default MessageBanner
