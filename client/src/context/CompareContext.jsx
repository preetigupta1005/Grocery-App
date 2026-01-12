import { createContext, useContext, useState, useEffect } from "react";

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [compareList, setCompareList] = useState([]);

  // Load compare list from localStorage on initial render
  useEffect(() => {
    const savedCompareList = localStorage.getItem("compareList");
    if (savedCompareList) {
      try {
        setCompareList(JSON.parse(savedCompareList));
      } catch (error) {
        console.error("Failed to parse compare list from localStorage", error);
        setCompareList([]);
      }
    }
  }, []);

  // Save compare list to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("compareList", JSON.stringify(compareList));
  }, [compareList]);

  const addToCompare = (product) => {
    // Check if product is already in compare list
    if (compareList.some(item => item._id === product._id)) {
      return { success: false, message: "Product is already in compare list" };
    }
    
    // Limit to 4 products for comparison
    if (compareList.length >= 4) {
      return { success: false, message: "You can only compare up to 4 products" };
    }
    
    setCompareList(prev => [...prev, product]);
    return { success: true, message: "Product added to compare list" };
  };

  const removeFromCompare = (productId) => {
    setCompareList(prev => prev.filter(item => item._id !== productId));
  };

  const clearCompareList = () => {
    setCompareList([]);
  };

  const isInCompareList = (productId) => {
    return compareList.some(item => item._id === productId);
  };

  return (
    <CompareContext.Provider value={{
      compareList,
      addToCompare,
      removeFromCompare,
      clearCompareList,
      isInCompareList
    }}>
      {children}
    </CompareContext.Provider>
  );
};

export const useCompareContext = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error("useCompareContext must be used within a CompareProvider");
  }
  return context;
};