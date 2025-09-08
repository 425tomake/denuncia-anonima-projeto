import { Alert } from 'react-native';

/**
 * @description
 * Simula o envio de uma denúncia para a API de backend.
 * Em um cenário real, este método faria uma chamada POST criptografada.
 * @param {Object} denunciationData - Os dados da denúncia a serem enviados.
 * @returns {Promise<string>} Retorna um hash único para a denúncia.
 */
export const sendDenunciation = async (denunciationData) => {
  Alert.alert('Enviando...', 'Criptografando e enviando sua denúncia de forma segura.');
  
  // Simulação da chamada de API com atraso para demonstração
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  const uniqueHash = 'd-' + Math.random().toString(36).substring(2, 10);
  
  return uniqueHash;
};
