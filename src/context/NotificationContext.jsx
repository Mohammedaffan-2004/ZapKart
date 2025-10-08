// src/context/NotificationContext.js
import { createContext, useContext, useReducer, useEffect, useRef } from "react";

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

// Constants
const NOTIFICATION_TYPES = {
  SUCCESS: "success",
  ERROR: "error",
};

const initialState = {
  visible: false,
  expanded: false,
  timerVisible: false,
  type: NOTIFICATION_TYPES.SUCCESS,
  customMessage: null,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "RESET": return { ...initialState };
    case "SET_TYPE": return { ...state, type: action.payload, customMessage: action.message };
    case "SHOW": return { ...state, visible: true };
    case "EXPAND": return { ...state, expanded: true };
    case "SHOW_TIMER": return { ...state, timerVisible: true };
    case "HIDE_TIMER": return { ...state, timerVisible: false };
    case "COLLAPSE": return { ...state, expanded: false };
    case "HIDE": return { ...state, visible: false };
    default: return state;
  }
};

// Animation timings
const TIMINGS = {
  showDelay: 100,
  expandDelay: 300,
  timerStart: 1000,
  timerDuration: 4000,
  collapseDelay: 300,
};

export const NotificationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const timeouts = useRef([]);

  const sleep = (ms) =>
    new Promise((resolve) => {
      const id = setTimeout(resolve, ms);
      timeouts.current.push(id);
    });

  const clearAll = () => {
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
  };

  useEffect(() => () => clearAll(), []);

  const triggerNotification = async (type = NOTIFICATION_TYPES.SUCCESS, message = null) => {
    clearAll();
    dispatch({ type: "RESET" });
    dispatch({ type: "SET_TYPE", payload: type, message });

    await sleep(TIMINGS.showDelay);
    dispatch({ type: "SHOW" });

    await sleep(TIMINGS.expandDelay);
    dispatch({ type: "EXPAND" });

    await sleep(TIMINGS.timerStart);
    dispatch({ type: "SHOW_TIMER" });

    await sleep(TIMINGS.timerDuration);
    dispatch({ type: "HIDE_TIMER" });
    dispatch({ type: "COLLAPSE" });

    await sleep(TIMINGS.collapseDelay);
    dispatch({ type: "HIDE" });
  };

  const dismissNotification = () => {
    clearAll();
    dispatch({ type: "HIDE_TIMER" });
    dispatch({ type: "COLLAPSE" });
    setTimeout(() => dispatch({ type: "HIDE" }), TIMINGS.collapseDelay);
  };

  return (
    <NotificationContext.Provider
      value={{ state, triggerNotification, dismissNotification }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
