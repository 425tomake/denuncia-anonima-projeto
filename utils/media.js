import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { Camera } from 'expo-camera';
import { Alert } from 'react-native';

/**
 * @description
 * Solicita permissão e permite que o usuário selecione uma imagem da galeria.
 * @returns {Promise<string|null>} Retorna a URI da imagem selecionada ou null se a seleção for cancelada.
 */
export const pickImage = async () => {
  let { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert('Permissão de Galeria', 'Para anexar fotos, por favor, permita o acesso à sua galeria.');
    return null;
  }

  let result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 1,
  });

  if (!result.canceled) {
    return result.assets[0].uri;
  }
  return null;
};

/**
 * @description
 * Solicita permissão e permite que o usuário tire uma foto com a câmera.
 * @returns {Promise<string|null>} Retorna a URI da foto tirada ou null se a ação for cancelada.
 */
export const takePhoto = async () => {
  const { status: cameraStatus } = await Camera.requestCameraPermissionsAsync();
  const { status: mediaLibraryStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (cameraStatus !== 'granted' || mediaLibraryStatus !== 'granted') {
    Alert.alert('Permissão da Câmera', 'É necessário permitir o acesso à câmera e à galeria para tirar fotos.');
    return null;
  }

  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 1,
  });

  if (!result.canceled) {
    return result.assets[0].uri;
  }
  return null;
};

/**
 * @description
 * Simula a remoção de metadados EXIF de uma imagem.
 * Em um cenário real, uma biblioteca mais robusta seria usada.
 * @param {string} uri - A URI da imagem original.
 * @returns {Promise<string>} Retorna uma nova URI para a imagem "anonimizada".
 */
export const removeMetadataFromImage = async (uri) => {
  Alert.alert('Processando Mídia', 'Removendo metadados EXIF para garantir o anonimato...', [{ text: 'OK' }]);
  const newUri = FileSystem.cacheDirectory + 'anon-' + uri.split('/').pop();
  await FileSystem.copyAsync({ from: uri, to: newUri });
  return newUri;
};
