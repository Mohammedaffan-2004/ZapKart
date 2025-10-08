// src/components/Notification.jsx
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";
import { useNotification } from "../context/NotificationContext";

const CONFIG = {
  success: {
    message: "Action completed successfully",
    color: "bg-green-500",
    textColor: "text-green-800",
    timerColor: "bg-green-400",
  },
  error: {
    message: "Something went wrong",
    color: "bg-red-500",
    textColor: "text-red-800",
    timerColor: "bg-red-400",
  },
};

const NotificationIcon = ({ type }) => {
  const color = type === "success" ? "bg-green-500" : "bg-red-500";
  return (
    <motion.div
      className={`w-8 h-8 rounded-full ${color} flex items-center justify-center`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.3 }}
    >
      {type === "success" ? <Check className="h-5 w-5 text-white" /> : <X className="h-5 w-5 text-white" />}
    </motion.div>
  );
};

const Notification = () => {
  const { state, dismissNotification } = useNotification();
  const { type, visible, expanded, timerVisible, customMessage } = state;
  const { message, textColor, timerColor } = CONFIG[type];
  const displayMessage = customMessage || message;

  return (
    <AnimatePresence>
  {visible && (
    <motion.div
      role="alert"
      className="fixed top-18 right-76 z-50"
       initial={{ y: -100, opacity: 0 }}      
  animate={{ y: 0, opacity: 1 }}         
  exit={{ y: -100, opacity: 0 }}          
  transition={{ duration: 0.4 }}
    >
      <motion.div
        className="bg-white shadow-xl relative overflow-hidden"
        initial={{ width: 64, height: 64, borderRadius: 32 }}
        animate={
          expanded
            ? { width: 320, height: 80, borderRadius: 12 }
            : { width: 64, height: 64, borderRadius: 32 }
        }
        transition={{ duration: 0.4 }}
      >
        {expanded && (
          <button
            onClick={dismissNotification}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {expanded ? (
          <div className="px-4 w-full flex flex-col items-center justify-center h-full relative">
            <div className="absolute left-4">
              <NotificationIcon type={type} />
            </div>
            <p className={`pl-12 text-center font-medium ${textColor}`}>
              {displayMessage}
            </p>
            {timerVisible && (
              <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gray-200 overflow-hidden">
                <motion.div
                  className={`${timerColor} h-full`}
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 4, ease: "linear" }}
                />
              </div>
            )}
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <NotificationIcon type={type} />
          </div>
        )}
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

  );
};

export default Notification;
