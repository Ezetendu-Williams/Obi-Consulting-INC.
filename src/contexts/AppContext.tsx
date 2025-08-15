"use client";

import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";

interface AppContextProps {
  editProfileOpen: boolean;
  setEditProfileOpen: Dispatch<SetStateAction<boolean>>;
}

const APPCONTEXT = createContext({} as AppContextProps);

export const useAppContext = () => {
  return useContext(APPCONTEXT);
};

export function AppContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [editProfileOpen, setEditProfileOpen] = useState(false);


  return (
    <APPCONTEXT.Provider
      value={{ editProfileOpen, setEditProfileOpen }}
    >
      {children}
    </APPCONTEXT.Provider>
  );
}
