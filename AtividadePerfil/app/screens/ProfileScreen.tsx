import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, Modal } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EditProfileModal from './EditProfileModal';

interface Profile {
  nome: string;
  sobrenome: string;
  idade: string;
  instituicao: string;
  curso: string;
}

export default function ProfileScreen() {
  const [profile, setProfile] = useState<Profile>({
    nome: 'Kaique',
    sobrenome: 'Silva',
    idade: '19',
    instituicao: 'Fatec Registro',
    curso: 'Desenvolvimento de Software multiplataforma',
  });
  const [modalVisible, setModalVisible] = useState(false);

  const loadProfile = async () => {
    const data = await AsyncStorage.getItem('profile');
    if (data) setProfile(JSON.parse(data));
    else await AsyncStorage.setItem('profile', JSON.stringify(profile));
  };

  useEffect(() => { loadProfile(); }, []);

  const handleSave = () => {
    loadProfile();
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Text>Nome: {profile.nome}</Text>
      <Text>Sobrenome: {profile.sobrenome}</Text>
      <Text>Idade: {profile.idade}</Text>
      <Text>Instituição: {profile.instituicao}</Text>
      <Text>Curso: {profile.curso}</Text>

      <Button title="Editar Perfil" onPress={() => setModalVisible(true)} />

      {/* Modal para edição */}
      <Modal visible={modalVisible} animationType="slide">
        <EditProfileModal
          onSave={() => handleSave()}
          onClose={() => setModalVisible(false)}
        />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#4a90e2' },
});
