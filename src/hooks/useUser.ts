import { useContext } from "react";
import {AuthContext} from "../context/AuthContext";
import type { User } from "firebase/auth";

export const useUser = (): User | null => {
  return useContext(AuthContext);
};
