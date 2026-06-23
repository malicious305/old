import { createContext, useContext, useEffect, useState } from "react";

const userContext = createContext();

export const UseUserContext = () => useContext(userContext);

export const UserProvider = ({ children }) => {
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedIsLogged = localStorage.getItem('isLogged');
    const savedUser = localStorage.getItem('user');

    if (savedIsLogged && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        const parsedIsLogged = JSON.parse(savedIsLogged);

        if (parsedIsLogged && parsedUser) {
          setUser(parsedUser);
          setIsLogged(true);
        }
      } catch (err) {
        console.error("Greška pri parsiranju localStorage:", err);
        setIsLogged(false);
        setUser(null);
      }
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('isLogged', JSON.stringify(isLogged));
  }, [user, isLogged]);

  const logout = () => {
    setIsLogged(false);
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('isLogged');
  };

  const values = {
    isLogged,
    setIsLogged,
    user,
    setUser,
    logout,
    loading,
  };

  return (
    <userContext.Provider value={values}>
      {children}
    </userContext.Provider>
  );
};
