import { useState } from 'react';
import { View, Text } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { Button, s } from '../components/ui';
import C from '../constants/colors';

export default function DashboardScreen() {
  const { user, logout } = useAuth();
  const [logoutError, setLogoutError] = useState('');

  const handleLogout = async () => {
    setLogoutError('');
    try {
      await logout();
    } catch {
      setLogoutError('Déconnexion impossible. Réessayez.');
    }
  };

  return (
    <View style={s.screen}>
      <Text style={s.title}>Bienvenue, {user.name}</Text>
      <Button title="Se déconnecter" color={C.red} onPress={handleLogout} />
      {!!logoutError && <Text style={s.error}>{logoutError}</Text>}
    </View>
  );
}
