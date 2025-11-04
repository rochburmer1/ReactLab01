import { people } from "./module-data"; // Upewnij się, że ta ścieżka i nazwa są poprawne
import { AppReducer } from './AppReducer';
import { useReducer } from "react";
import AppContext from "./AppContext";

// 1. Zdefiniuj stan początkowy (przeniesione z App.jsx)
const initialState = {
  items: people, 
};

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(AppReducer, initialState);
  
  const contextValue = {
    items: state.items,
    dispatch: dispatch,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;