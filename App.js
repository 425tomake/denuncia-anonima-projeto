import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import QuickAccessScreen from './components/QuickAccessScreen';
import DenunciationFormScreen from './components/DenunciationFormScreen';
import ConfirmationScreen from './components/ConfirmationScreen';
import PropTypes from 'prop-types';


/**
 * @description
 * Ponto de entrada da aplicação. Gerencia o fluxo de navegação entre as telas.
 * Este componente atua como um roteador simples baseado em estado.
 * * @component
 */
export default function App() {
  const [screen, setScreen] = useState('quickAccess');
  const [denunciationHash, setDenunciationHash] = useState(null);

  /**
   * @description
   * Callback para iniciar o formulário de denúncia.
   */
  const handleStartDenunciation = () => {
    setScreen('denunciationForm');
  };

  /**
   * @description
   * Callback para processar o envio bem-sucedido da denúncia.
   * @param {string} hash - O hash único da denúncia.
   */
  const handleDenunciationSent = (hash) => {
    setDenunciationHash(hash);
    setScreen('confirmation');
  };

  /**
   * @description
   * Callback para retornar à tela inicial.
   */
  const handleNewDenunciation = () => {
    setScreen('quickAccess');
  };

  let content;
  switch (screen) {
    case 'quickAccess':
      content = <QuickAccessScreen onStartDenunciation={handleStartDenunciation} />;
      break;
    case 'denunciationForm':
      content = <DenunciationFormScreen onDenunciationSent={handleDenunciationSent} />;
      break;
    case 'confirmation':
      content = <ConfirmationScreen denunciationHash={denunciationHash} onNewDenunciation={handleNewDenunciation} />;
      break;
    default:
      content = <QuickAccessScreen onStartDenunciation={handleStartDenunciation} />;
  }

  return (
    <View style={styles.appContainer}>
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
});
