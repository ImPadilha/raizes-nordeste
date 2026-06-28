import { createContext, useContext, useEffect, useState } from "react";
import { stores } from "../data/stores";

const StoreContext = createContext();
const STORE_KEY = "raizes_selected_store";

export function StoreProvider({ children }) {
  const [selectedStore, setSelectedStore] = useState(null);

  useEffect(() => {
    const savedStore = localStorage.getItem(STORE_KEY);

    if (savedStore) {
      setSelectedStore(JSON.parse(savedStore));
    } else {
      setSelectedStore(stores[0]);
    }
  }, []);

  function selectStore(store) {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
    setSelectedStore(store);
  }

  return (
    <StoreContext.Provider
      value={{
        selectedStore,
        selectStore,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}