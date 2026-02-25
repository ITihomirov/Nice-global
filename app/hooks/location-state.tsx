"use client"
import React, { createContext, useContext, useState } from 'react';

type GlobalStateContextType = {
  globalState: number;
  setGlobalState: React.Dispatch<React.SetStateAction<number>>;
};

const initialContextValue: GlobalStateContextType = {
  globalState: 1,
  setGlobalState: () => {}, 
};

export const GlobalStateContext = createContext<GlobalStateContextType>(initialContextValue);

interface GlobalStateProviderProps {
  children: React.ReactNode;
}

export const GlobalStateProvider: React.FC<GlobalStateProviderProps> = ({ children }) => {
  const [globalState, setGlobalState] = useState(1);
  
  return (
    <GlobalStateContext.Provider value={{ globalState, setGlobalState }}>
      {children}
    </GlobalStateContext.Provider>
  );
};

export const useGlobalState = () => {
  return useContext(GlobalStateContext);
};