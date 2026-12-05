import { getMe } from "@/api/auth";
import { useQuery } from "@tanstack/react-query";
import { createContext, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { data, isLoading, isError } = useQuery({
    queryFn: getMe,
    queryKey: ["me"],
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  console.log("Get Me Data: ", data);

  const currentUser = data?.data || null;
  const isAuthenticated = Boolean(currentUser) && !isError;

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, currentUser, isLoading, isError }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
