import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

// Pengaman ringan untuk demo. Password ikut terbundel di JavaScript sehingga
// BUKAN keamanan sungguhan. Untuk produksi, pakai backend + autentikasi nyata.
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "admin123";
const SESSION_KEY = "tkj-belajar:admin";

const AuthContext = createContext(null);

function readSession() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(readSession);

  const login = useCallback((password) => {
    if (password === ADMIN_PASSWORD) {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // abaikan: sesi tetap aktif di memori
      }
      setIsAdmin(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // abaikan
    }
    setIsAdmin(false);
  }, []);

  const value = useMemo(() => ({ isAdmin, login, logout }), [isAdmin, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}
