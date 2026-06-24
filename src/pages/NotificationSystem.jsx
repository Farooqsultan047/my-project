
import React, { createContext, useContext, useState } from "react";
import {
  X,
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  Info,
} from "lucide-react";

// ============================================================
// CONTEXT
// ============================================================

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  const addNotification = (
    message,
    type = "info",
    duration = 3000
  ) => {
    const id = Date.now() + Math.random();

    setNotifications((prev) => [
      ...prev,
      { id, message, type },
    ]);

    if (duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        addNotification,
        removeNotification,
        notifications,
      }}
    >
      {children}

      <NotificationToast
        notifications={notifications}
        removeNotification={removeNotification}
      />
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      "useNotification must be used inside NotificationProvider"
    );
  }

  return context;
};

// ============================================================
// TOAST COMPONENT
// ============================================================

const NotificationToast = ({
  notifications,
  removeNotification,
}) => {
  const typeStyles = {
    success:
      "bg-green-50 border-green-200 text-green-700",
    error:
      "bg-red-50 border-red-200 text-red-700",
    warning:
      "bg-yellow-50 border-yellow-200 text-yellow-700",
    info:
      "bg-blue-50 border-blue-200 text-blue-700",
  };

  const icons = {
    success: CheckCircle,
    error: AlertTriangle,
    warning: AlertCircle,
    info: Info,
  };

  return (
    <div className="fixed top-5 right-5 z-50 space-y-3 w-80">
      {notifications.map((notification) => {
        const Icon =
          icons[notification.type] || Info;

        return (
          <div
            key={notification.id}
            className={`border rounded-xl p-4 shadow-lg flex items-start gap-3 ${typeStyles[notification.type]}`}
          >
            <Icon className="w-5 h-5 mt-1 flex-shrink-0" />

            <div className="flex-1">
              <p className="text-sm font-medium">
                {notification.message}
              </p>
            </div>

            <button
              onClick={() =>
                removeNotification(notification.id)
              }
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

// ============================================================
// PAGE COMPONENT
// ============================================================

function NotificationSystemPage() {
  const { addNotification } = useNotification();

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          Notification System
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <button
            onClick={() =>
              addNotification(
                "Operation completed successfully!",
                "success"
              )
            }
            className="bg-green-500 text-white px-4 py-3 rounded-lg"
          >
            Success
          </button>

          <button
            onClick={() =>
              addNotification(
                "Something went wrong!",
                "error"
              )
            }
            className="bg-red-500 text-white px-4 py-3 rounded-lg"
          >
            Error
          </button>

          <button
            onClick={() =>
              addNotification(
                "Please check your inputs.",
                "warning"
              )
            }
            className="bg-yellow-500 text-white px-4 py-3 rounded-lg"
          >
            Warning
          </button>

          <button
            onClick={() =>
              addNotification(
                "New update available.",
                "info"
              )
            }
            className="bg-blue-500 text-white px-4 py-3 rounded-lg"
          >
            Info
          </button>

        </div>
      </div>
    </div>
  );
}

// ============================================================
// DEFAULT EXPORT
// ============================================================

export default function NotificationSystem() {
  return (
    <NotificationProvider>
      <NotificationSystemPage />
    </NotificationProvider>
  );
}