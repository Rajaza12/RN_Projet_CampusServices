import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);
const read = async (key, fallback) => JSON.parse(await AsyncStorage.getItem(key)) ?? fallback;

// Authentification locale de démonstration (mot de passe non chiffré)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const email = await read('session', null);
      const users = await read('users', []);
      setUser(users.find((u) => u.email === email) || null);
      setLoading(false);
    })();
  }, []);

  const open = async (u) => {
    await AsyncStorage.setItem('session', JSON.stringify(u.email));
    setUser(u);
  };
  const register = async (data) => {
    const users = await read('users', []);
    if (users.some((u) => u.email === data.email)) throw new Error('Cet e-mail existe déjà.');
    await AsyncStorage.setItem('users', JSON.stringify([...users, data]));
    await open(data);
  };
  const login = async (email, password) => {
    const found = (await read('users', [])).find((u) => u.email === email && u.password === password);
    if (!found) throw new Error('E-mail ou mot de passe incorrect.');
    await open(found);
  };
  const logout = async () => {
    await AsyncStorage.removeItem('session');
    setUser(null);
  };
  const updateName = async (name) => {
    const updated = { ...user, name };
    const users = (await read('users', [])).map((u) => (u.email === user.email ? updated : u));
    await AsyncStorage.setItem('users', JSON.stringify(users));
    setUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateName }}>
      {children}
    </AuthContext.Provider>
  );
}
