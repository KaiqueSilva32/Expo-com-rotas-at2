import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface EditProfileModalProps {
  onSave: () => void;
  onClose: () => void;
}

interface Profile {
  nome: string;
  sobrenome: string;
  idade: string;
  instituicao: string;
  curso: string;
}

export default function EditProfileModal({ onSave, onClose }: EditProfileModalProps) {
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [idade, setIdade] = useState('');
  const [instituicao, setInstituicao] = useState('');
  const [curso, setCurso] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      const data = await AsyncStorage.getItem('profile');
      if (data) {
        const profile: Profile = JSON.parse(data);
        setNome(profile.nome || '');
        setSobrenome(profile.sobrenome || '');
        setIdade(profile.idade || '');
        setInstituicao(profile.instituicao || '');
        setCurso(profile.curso || '');
      }
    };
    loadProfile();
  }, []);

  const saveProfile = async () => {
    const profile: Profile = { nome, sobrenome, idade, instituicao, curso };
    await AsyncStorage.setItem('profile', JSON.stringify(profile));
    onSave();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Perfil</Text>
      <TextInput placeholder="Nome" style={styles.input} value={nome} onChangeText={setNome} />
      <TextInput placeholder="Sobrenome" style={styles.input} value={sobrenome} onChangeText={setSobrenome} />
      <TextInput placeholder="Idade" style={styles.input} value={idade} onChangeText={setIdade} keyboardType="numeric" />
      <TextInput placeholder="Instituição" style={styles.input} value={instituicao} onChangeText={setInstituicao} />
      <TextInput placeholder="Curso" style={styles.input} value={curso} onChangeText={setCurso} />
      <View style={styles.buttons}>
        <Button title="Salvar" onPress={saveProfile} />
        <Button title="Cancelar" onPress={onClose} color="red" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20, color: '#4a90e2', textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 8 },
  buttons: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 20 },
});
