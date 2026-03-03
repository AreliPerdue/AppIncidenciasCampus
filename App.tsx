import React, { useState } from 'react';
import { Alert } from 'react-native';
import { View, Text, TextInput, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function App() {
  const [incidencia, setIncidencia] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [prioridad, setPrioridad] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const enviarReporte = () => {
    if (!incidencia || !ubicacion || !prioridad) {
      Alert.alert("Error", "Por favor llena todos los campos y selecciona las opciones.");
      return;
    }
    // Abre el pop-up de éxito
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    // Limpiar el formulario después de enviar
    setIncidencia('');
    setUbicacion('');
    setPrioridad('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Reporte Tecmilenio</Text>
      
      {/* Campo: Incidencia */}
      <Text style={styles.label}>¿Qué sucede?</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Proyector no enciende"
        value={incidencia}
        onChangeText={setIncidencia}
        placeholderTextColor="#999"
      />

      {/* Campo: Ubicación (Dropdown) */}
      <Text style={styles.label}>¿En dónde?</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={ubicacion}
          onValueChange={(itemValue) => setUbicacion(itemValue)}
          style={[styles.picker, { color: '#333' }]} // <-- Fuerza el color del texto seleccionado
          dropdownIconColor="#006837" // <-- Flechita verde
        >
          <Picker.Item label="Selecciona una ubicación..." value="" color="#999" />
          <Picker.Item label="Cafetería" value="Cafetería" color="#fff" />
          <Picker.Item label="Biblioteca" value="Biblioteca" color="#fff" />
          <Picker.Item label="Baños" value="Baños" color="#fff" />
          <Picker.Item label="Laboratorio MAC" value="Laboratorio MAC" color="#fff" />
        </Picker>
      </View>

      {/* Campo: Prioridad (Dropdown) */}
      <Text style={styles.label}>Nivel de Prioridad</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={prioridad}
          onValueChange={(itemValue) => setPrioridad(itemValue)}
          style={[styles.picker, { color: '#333' }]} // <-- Fuerza el color del texto seleccionado
          dropdownIconColor="#006837" // <-- Flechita verde
        >
          <Picker.Item label="Selecciona la prioridad..." value="" color="#999" />
          <Picker.Item label="Baja" value="Baja" color="#fff" />
          <Picker.Item label="Media" value="Media" color="#fff" />
          <Picker.Item label="Alta" value="Alta" color="#fff" />
        </Picker>
      </View>

      {/* Botón Principal Personalizado */}
      <TouchableOpacity style={styles.botonEnviar} onPress={enviarReporte}>
        <Text style={styles.textoBoton}>Registrar Incidencia</Text>
      </TouchableOpacity>

      {/* Pop-up de Confirmación (Modal) */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={cerrarModal}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalView}>
            {/* Elemento decorativo verde */}
            <View style={styles.iconoExito}>
              <Text style={styles.palomita}>✓</Text>
            </View>
            
            <Text style={styles.modalTitulo}>¡REPORTE ENVIADO!</Text>
            <Text style={styles.modalTexto}>
              Tu reporte para <Text style={styles.textoDestacado}>{ubicacion}</Text> ha sido registrado con éxito.
            </Text>
            <Text style={styles.modalDetalle}>Prioridad: {prioridad}</Text>

            <TouchableOpacity style={styles.botonCerrar} onPress={cerrarModal}>
              <Text style={styles.textoBotonCerrar}>Entendido</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  // Colores Tecmilenio: Verde oscuro (#006837), Blanco, Gris claro.
  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    backgroundColor: '#F3F5F4', // Gris muy claro para el fondo
  },
  titulo: {
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 30,
    textAlign: 'center',
    color: '#006837', // Verde Tecmilenio
    textTransform: 'uppercase',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 20,
    fontSize: 16,
  },
  pickerContainer: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 20,
    overflow: 'hidden', // Asegura que el picker respete los bordes curvos
  },
  picker: {
    height: 55,
    width: '100%',
  },
  botonEnviar: {
    backgroundColor: '#006837', // Verde Tecmilenio
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  textoBoton: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  
  /* ESTILOS DEL MODAL (POP-UP) */
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Fondo oscuro semitransparente
  },
  modalView: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
    borderTopWidth: 8,
    borderTopColor: '#006837', // Detalle superior en verde
  },
  iconoExito: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E6F4EA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  palomita: {
    fontSize: 35,
    color: '#006837',
    fontWeight: 'bold',
  },
  modalTitulo: {
    fontSize: 22,
    fontWeight: '900',
    color: '#006837',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalTexto: {
    fontSize: 16,
    color: '#080808',
    textAlign: 'center',
    marginBottom: 5,
    lineHeight: 22,
  },
  textoDestacado: {
    fontWeight: 'bold',
    color: '#333',
  },
  modalDetalle: {
    fontSize: 14,
    color: '#777',
    fontStyle: 'italic',
    marginBottom: 25,
  },
  botonCerrar: {
    backgroundColor: '#F3F5F4',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#006837',
  },
  textoBotonCerrar: {
    color: '#006837',
    fontSize: 16,
    fontWeight: 'bold',
  },
});