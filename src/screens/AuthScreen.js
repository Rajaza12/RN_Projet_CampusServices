import { useState } from 'react';
import { View, Text } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { Input, Button, s } from '../components/ui';

// Un seul composant pour la connexion et l'inscription
export default function AuthScreen({ route, navigation }) {
  const isRegister = route.name === 'Inscription';
  const { login, register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async () => {
    const mail = email.trim().toLowerCase();
    if (isRegister && !name.trim()) return setError('Saisissez votre nom.');
    if (!/^\S+@\S+\.\S+$/.test(mail)) return setError('E-mail invalide.');
    if (password.length < 6) return setError('Mot de passe : 6 caractères minimum.');
    try {
      if (isRegister) await register({ name: name.trim(), email: mail, password });
      else await login(mail, password);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <View style={[s.screen, { justifyContent: 'center' }]}>
      <Text style={s.title}>Campus Services</Text>
      {isRegister && <Input placeholder="Nom complet" value={name} onChangeText={setName} />}
      <Input placeholder="E-mail" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Input placeholder="Mot de passe" value={password} onChangeText={setPassword} secureTextEntry />
      {!!error && <Text style={s.error}>{error}</Text>}
      <Button title={isRegister ? "S'inscrire" : 'Se connecter'} onPress={submit} />
      <Text style={s.bold} onPress={() => navigation.navigate(isRegister ? 'Connexion' : 'Inscription')}>
        {isRegister ? "J'ai déjà un compte" : 'Créer un compte'}
      </Text>
    </View>
  );
}
