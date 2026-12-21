
function FeedbackMessage({ message, type = 'info' }) {
  if (!message) {
    return null;
  }

  return (
    <div
      className={`feedback feedback-${type}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      {message}
    </div>
  );
}

export default FeedbackMessage;
