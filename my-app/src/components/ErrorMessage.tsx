interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">⚠️</div>
      <h3 className="empty-state-title">Error</h3>
      <p className="empty-state-text">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="search-button" style={{ marginTop: '16px' }}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;