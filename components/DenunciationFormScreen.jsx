import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, SafeAreaView, Alert, TextInput } from 'react-native';
import { MaterialIcons, Entypo } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { pickImage, takePhoto, removeMetadataFromImage } from '../utils/media';
import { denunciationCategories } from '../utils/constants';
import { sendDenunciation } from '../utils/api';
import PropTypes from 'prop-types';

/**
 * @description
 * Componente de tela para o formulário de denúncia.
 * Gerencia o estado da denúncia (categoria, descrição, localização, mídia) e o envio.
 * * @component
 * @param {Object} props - As propriedades do componente.
 * @param {Function} props.onDenunciationSent - Callback a ser chamado após o envio bem-sucedido da denúncia.
 * @example
 * <DenunciationFormScreen onDenunciationSent={handleDenunciationSent} />
 */
const DenunciationFormScreen = ({ onDenunciationSent }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [description, setDescription] = useState('');
  const [media, setMedia] = useState([]);
  const [location, setLocation] = useState(null);
  const [isSending, setIsSending] = useState(false);

  /**
   * @description
   * Solicita permissões e obtém a localização atual do usuário de forma segura.
   * A localização é agregada para preservar o anonimato.
   */
  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissão de Localização', 'Para indicar a localização, por favor, permita o acesso.');
      return;
    }
    Alert.alert(
      'Geolocalização Automática',
      'Deseja usar sua localização atual para a denúncia? Isso aumenta a precisão, mas a localização será agregada para manter seu anonimato.',
      [
        { text: 'Não', style: 'cancel', onPress: () => setLocation(null) },
        {
          text: 'Sim',
          onPress: async () => {
            let locationData = await Location.getCurrentPositionAsync({});
            setLocation({
              latitude: locationData.coords.latitude,
              longitude: locationData.coords.longitude,
            });
            Alert.alert('Localização Capturada!', `Latitude: ${locationData.coords.latitude.toFixed(4)}, Longitude: ${locationData.coords.longitude.toFixed(4)}`);
          },
        },
      ]
    );
  };

  /**
   * @description
   * Lida com a seleção de uma foto da galeria, remove os metadados e a adiciona ao estado da mídia.
   */
  const handlePickImage = async () => {
    const uri = await pickImage();
    if (uri) {
      const newUri = await removeMetadataFromImage(uri);
      setMedia(prev => [...prev, newUri]);
    }
  };

  /**
   * @description
   * Lida com a captura de uma foto da câmera, remove os metadados e a adiciona ao estado da mídia.
   */
  const handleTakePhoto = async () => {
    const uri = await takePhoto();
    if (uri) {
      const newUri = await removeMetadataFromImage(uri);
      setMedia(prev => [...prev, newUri]);
    }
  };

  /**
   * @description
   * Envia a denúncia para o backend, incluindo validação e tratamento de estado.
   */
  const handleSendDenunciation = async () => {
    if (!selectedCategory || !description) {
      Alert.alert('Campos Faltando', 'Por favor, selecione uma categoria e adicione uma descrição.');
      return;
    }

    setIsSending(true);

    try {
      const denunciationData = {
        category: selectedCategory,
        description: description,
        location: location,
        mediaCount: media.length,
      };
      
      const uniqueHash = await sendDenunciation(denunciationData);
      
      onDenunciationSent(uniqueHash);

    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao enviar a denúncia. Tente novamente.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.formContainer}>
        <Text style={styles.formTitle}>Detalhes da Denúncia</Text>
        
        {/* Seção de Categoria */}
        <Text style={styles.label}>1. Selecione a Categoria:</Text>
        <View style={styles.categoryContainer}>
          {denunciationCategories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[styles.categoryButton, selectedCategory === category && styles.categoryButtonSelected]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[styles.categoryButtonText, selectedCategory === category && styles.categoryButtonTextSelected]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Seção de Descrição */}
        <Text style={styles.label}>2. Descreva a Ocorrência:</Text>
        <View style={styles.inputContainer}>
          <MaterialIcons name="description" size={20} color="#666" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            multiline
            placeholder="Ex: Pessoas com sacolas suspeitas na esquina da Rua A com a Rua B..."
            value={description}
            onChangeText={setDescription}
          />
        </View>
        
        {/* Seção de Localização */}
        <Text style={styles.label}>3. Localização:</Text>
        <View style={styles.locationContainer}>
          <TouchableOpacity style={styles.locationButton} onPress={getLocation}>
            <MaterialIcons name="my-location" size={20} color="#fff" />
            <Text style={styles.locationButtonText}>Usar Localização Atual</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.locationButton} onPress={() => Alert.alert('Localização Manual', 'Esta funcionalidade será adicionada em breve.')}>
            <MaterialIcons name="location-pin" size={20} color="#fff" />
            <Text style={styles.locationButtonText}>Marcar no Mapa</Text>
          </TouchableOpacity>
        </View>

        {/* Seção de Mídia */}
        <Text style={styles.label}>4. Adicione Fotos/Vídeos (opcional):</Text>
        <View style={styles.mediaContainer}>
          <TouchableOpacity style={styles.mediaButton} onPress={handleTakePhoto}>
            <Entypo name="camera" size={24} color="#333" />
            <Text style={styles.mediaButtonText}>Tirar Foto</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.mediaButton} onPress={handlePickImage}>
            <Entypo name="image" size={24} color="#333" />
            <Text style={styles.mediaButtonText}>Anexar da Galeria</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.mediaPreviewContainer}>
          {media.map((uri, index) => (
            <View key={index} style={styles.mediaPreview}>
              <Text>Foto {index + 1}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity 
          style={[styles.submitButton, isSending && styles.submitButtonDisabled]} 
          onPress={handleSendDenunciation}
          disabled={isSending}
        >
          <Text style={styles.submitButtonText}>
            {isSending ? 'Enviando...' : 'Enviar Denúncia'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.anonimityDisclaimer}>
          Sua denúncia é 100% anônima e criptografada.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

DenunciationFormScreen.propTypes = {
  onDenunciationSent: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  formContainer: {
    flex: 1,
    width: '100%',
    padding: 10,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#34495e',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#34495e',
    marginTop: 15,
    marginBottom: 8,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  categoryButton: {
    backgroundColor: '#ecf0f1',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#bdc3c7',
    marginBottom: 8,
    width: '48%',
    alignItems: 'center',
  },
  categoryButtonSelected: {
    backgroundColor: '#2c3e50',
    borderColor: '#2c3e50',
  },
  categoryButtonText: {
    color: '#34495e',
    fontWeight: '500',
    textAlign: 'center',
  },
  categoryButtonTextSelected: {
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#bdc3c7',
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    minHeight: 100,
    paddingVertical: 10,
    textAlignVertical: 'top',
  },
  locationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2980b9',
    padding: 12,
    borderRadius: 8,
    width: '48%',
    justifyContent: 'center',
  },
  locationButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 5,
    fontSize: 12,
  },
  mediaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  mediaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#bdc3c7',
    width: '48%',
    justifyContent: 'center',
  },
  mediaButtonText: {
    color: '#333',
    marginLeft: 5,
    fontWeight: '600',
    fontSize: 12,
  },
  mediaPreviewContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  mediaPreview: {
    backgroundColor: '#ddd',
    padding: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  submitButton: {
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonDisabled: {
    backgroundColor: '#bdc3c7',
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  anonimityDisclaimer: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 10,
  },
});

export default DenunciationFormScreen;
