import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { Entypo, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import PropTypes from 'prop-types';

/**
 * @description
 * Componente de tela para o acesso rápido, servindo como a tela inicial do aplicativo.
 * Oferece as principais ações do usuário de forma clara e direta.
 * * @component
 * @param {Object} props - As propriedades do componente.
 * @param {Function} props.onStartDenunciation - Callback para iniciar o formulário de denúncia.
 * @example
 * <QuickAccessScreen onStartDenunciation={handleStartDenunciation} />
 */
const QuickAccessScreen = ({ onStartDenunciation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Denúncia Anônima</Text>
        <Text style={styles.subtitle}>Sua segurança começa aqui.</Text>
      </View>
      <View style={styles.content}>
        <TouchableOpacity style={styles.buttonPrimary} onPress={onStartDenunciation}>
          <MaterialIcons name="security" size={24} color="#fff" />
          <Text style={styles.buttonPrimaryText}>Fazer Denúncia Anônima</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonSecondary} onPress={() => Alert.alert('Funcionalidade em desenvolvimento', 'O acompanhamento de denúncias será adicionado em breve.')}>
          <Entypo name="text-document-inverted" size={24} color="#3498db" />
          <Text style={styles.buttonSecondaryText}>Acompanhar Denúncia</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonSecondary} onPress={() => Alert.alert('Funcionalidade em desenvolvimento', 'O mapa de calor será adicionado em breve.')}>
          <FontAwesome name="map" size={24} color="#27ae60" />
          <Text style={styles.buttonSecondaryText}>Ver Mapa de Criminalidade</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.disclaimerContainer}>
        <Text style={styles.disclaimerText}>
          Sua denúncia é 100% anônima e criptografada. Nenhum dado pessoal é coletado.
        </Text>
      </View>
    </SafeAreaView>
  );
};

QuickAccessScreen.propTypes = {
  onStartDenunciation: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  content: {
    width: '100%',
    alignItems: 'center',
  },
  buttonPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    marginBottom: 15,
    justifyContent: 'center',
  },
  buttonPrimaryText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 10,
  },
  buttonSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
  },
  buttonSecondaryText: {
    color: '#34495e',
    fontWeight: '600',
    fontSize: 16,
    marginLeft: 10,
  },
  disclaimerContainer: {
    marginTop: 40,
    padding: 15,
    backgroundColor: '#bdc3c7',
    borderRadius: 8,
    width: '100%',
  },
  disclaimerText: {
    color: '#34495e',
    fontSize: 12,
    textAlign: 'center',
  },
});

export default QuickAccessScreen;
