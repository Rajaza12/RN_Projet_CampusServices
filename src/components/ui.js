import { Text, TextInput, Pressable, StyleSheet } from 'react-native';
import C from '../constants/colors';

export const Input = (props) => <TextInput style={s.input} placeholderTextColor={C.gray} {...props} />;

export const Button = ({ title, onPress, color = C.primary }) => (
  <Pressable style={[s.btn, { backgroundColor: color }]} onPress={onPress}>
    <Text style={s.btnText}>{title}</Text>
  </Pressable>
);

export const s = StyleSheet.create({
  screen: { flex: 1, padding: 20, backgroundColor: C.white },
  title: { fontSize: 24, fontWeight: 'bold', color: C.primary, marginBottom: 16 },
  input: { borderWidth: 1, borderColor: C.light, borderRadius: 10, padding: 12, marginBottom: 10, color: '#000' },
  btn: { padding: 14, borderRadius: 10, alignItems: 'center', marginVertical: 5 },
  btnText: { color: C.white, fontWeight: '600' },
  card: { backgroundColor: C.light, borderRadius: 12, padding: 14, marginBottom: 10 },
  bold: { fontWeight: 'bold', color: C.primary },
  error: { color: C.red, marginBottom: 8 },
});
