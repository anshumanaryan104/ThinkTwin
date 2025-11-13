import { useState, useEffect } from 'react';

let toastId = 0;
const toastListeners = new Set();

export const showToast = (message, type = 'success') => {
  const id = toastId++;
  const toast = { id, message, type };
  toastListeners.forEach(listener => listener(toast));
};

function Toast() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const addToast = (toast) => {
      setToasts(prev => [...prev, toast]);
      const timeoutId = setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== toast.id));
      }, 3000);

      // Store timeout ID with the toast
      toast.timeoutId = timeoutId;
    };

    toastListeners.add(addToast);
    return () => toastListeners.delete(addToast);
  }, []);

  const removeToast = (id, timeoutId) => {
    // Clear the timeout if manually dismissed
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`px-6 py-3 rounded-lg shadow-lg border animate-slide-in-right ${
            toast.type === 'success'
              ? 'bg-green-500 bg-opacity-10 border-green-500'
              : toast.type === 'error'
              ? 'bg-red-500 bg-opacity-10 border-red-500'
              : 'bg-blue-500 bg-opacity-10 border-blue-500'
          }`}
        >
          <div className="flex items-center gap-3 text-white">
            {toast.type === 'success' && (
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
            {toast.type === 'error' && (
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
            <p className="font-medium flex-1">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id, toast.timeoutId)}
              className="ml-2 text-white hover:text-gray-300 transition-colors flex-shrink-0"
              aria-label="Close notification"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Toast;
