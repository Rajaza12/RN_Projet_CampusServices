import { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { s } from '../components/ui';

export default function DashboardScreen() {
  const { user } = useAuth();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // API de test : les textes sont fictifs (faux latin)
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setNews)
      .catch(() => setError('Actualités indisponibles. Vérifiez la connexion.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={s.screen}>
      <Text style={s.title}>Bienvenue, {user.name}</Text>
      {loading && <ActivityIndicator />}
      {!!error && <Text style={s.error}>{error}</Text>}
      <FlatList data={news} keyExtractor={(n) => String(n.id)}
        renderItem={({ item }) => <View style={s.card}><Text style={s.bold}>{item.title}</Text></View>} />
    </View>
  );
}
