export function LoadingSpinner() {
  return (
    <div className="text-center py-12">
      <div className="text-4xl mb-4">⏳</div>
      <p className="text-gray-600">Завантаження...</p>
    </div>
  );
}

export function ErrorMessage({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="bg-red-50 border border-red-200 p-8 rounded-lg text-center">
      <div className="text-4xl mb-4">⚠️</div>
      <p className="text-red-700 mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded transition"
        >
          Спробувати ще раз
        </button>
      )}
    </div>
  );
}

export function EmptyMessage({ message }: { message: string }) {
  return (
    <div className="bg-white p-8 rounded-lg shadow text-center">
      <div className="text-4xl mb-4">📋</div>
      <p className="text-gray-600">{message}</p>
    </div>
  );
}
