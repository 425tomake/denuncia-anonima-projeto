import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Modal } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import PropTypes from 'prop-types';

/**
 * @description
 * Componente de tela para exibir a confirmação de envio da denúncia e o código de rastreamento.
 * Utiliza um modal para sobrepor a tela e garantir a atenção do usuário.
 * * @component
 * @param {Object} props - As propriedades do componente.
 * @param {string} props.denunciationHash - O código de hash único da denúncia.
 * @param {Function} props.onNewDenunciation - Callback para iniciar uma nova denúncia.
 * @example
 * <ConfirmationScreen denunciationHash="d-xyz123abc" onNewDenunciation={handleNewDenunciation} />
 */
const ConfirmationScreen = ({ denunciationHash, onNewDenunciation }) => {
  const [modalVisible, setModalVisible] = useState(true);

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
      }}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalView}>
          <MaterialIcons name="check-circle" size={80} color="#27ae60" style={{ marginBottom: 20 }} />
          <Text style={styles.modalTitle}>Denúncia Enviada!</Text>
          <Text style={styles.modalText}>
            Sua denúncia foi enviada com sucesso e de forma totalmente anônima.
          </Text>
          <Text style={styles.hashLabel}>Código de Acompanhamento (Guarde-o):</Text>
          <Text style={styles.hashText}>{denunciationHash}</Text>
          <TouchableOpacity
            style={styles.modalButton}
            onPress={() => {
              setModalVisible(false);
              onNewDenunciation();
            }}
          >
            <Text style={styles.modalButtonText}>Fazer Nova Denúncia</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

ConfirmationScreen.propTypes = {
  denunciationHash: PropTypes.string.isRequired,
  onNewDenunciation: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#34495e',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 16,
    color: '#34495e',
  },
  hashLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#7f8c8d',
  },
  hashText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 5,
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#ecf0f1',
    borderRadius: 5,
  },
  modalButton: {
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 10,
    elevation: 2,
    marginTop: 15,
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
});

export default ConfirmationScreen;