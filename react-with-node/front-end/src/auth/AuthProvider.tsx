import { AuthContext } from "./AuthContext";

function AuthProvider({ children }: { children: React.ReactNode }) {
  const user = { id: 1, role: "ADMIN" } as const; // from API / token
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
