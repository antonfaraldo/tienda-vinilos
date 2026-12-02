import React from "react";
import {
    View, 
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    FlatList,
    Alert,
    Platform,
} from "react-native";

import { useRouter } from "expo-router";

import { useCarrito } from '../src/context/CarritoContext';
import { ItemCarrito } from '../src/types/vinilo';
import { obtenerImagenVinilo } from '../src/utils/imagenes';

export default function CarritoScreen() {
    // Se inicializa el router
    const router = useRouter();

    // Se extraen los datos y acciones desde CarritoContext
    const {
        items,
        aumentarCantidad,
        disminuirCantidad,
        eliminarDelCarrito,
        totalArticulos,
        totalPrecio,
        vaciarCarrito,
    } = useCarrito();

    const confirmarAccion  = (titulo: string, mensaje: string, alConfirmar: () => void) => {
        if (Platform.OS === 'web') {
            // En la web, usamos window.confirm para mostrar un diálogo de confirmación
            if (window.confirm(`${titulo}\n\n${mensaje}`)) {
                alConfirmar();
            }
        } else {
            Alert.alert(titulo, mensaje, [
            // En android y iOS, usamos Alert.alert para mostrar un diálogo de confirmación
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Confirmar', style: 'destructive', onPress: alConfirmar },
            ]);
        }
    };

    const manejarRestar = (item: ItemCarrito) => {
        if (item.cantidad > 1) {
            disminuirCantidad(item.vinilo.id);
        } else {
            confirmarAccion(
                'Eliminar vinilo',
                `¿Quieres quitar "${item.vinilo.titulo}" de tu carrito?`,
                () => eliminarDelCarrito(item.vinilo.id)
            );
        }
    };

    const manejarEliminar = (item: ItemCarrito) => {
        confirmarAccion(
            'Eliminar vinilo',
            `¿Seguro que quieres eliminar "${item.vinilo.titulo}" del carrito?`,
            () => eliminarDelCarrito(item.vinilo.id)
        );
    };

    const manejarVaciar = () => {
        confirmarAccion(
            'Vaciar carrito',
            '¿Seguro que quieres vaciar todo el carrito?',
            () => vaciarCarrito()
        );
    };
    
    const manejarFinalizarCompra = () => {
        confirmarAccion(
            'Confirmar pedido',
            `Total a pagar: ${totalPrecio.toFixed(2)} € (${totalArticulos} artículos).\n¿Deseas tramitar el pedido?`,
            () => {
                vaciarCarrito();
                if (Platform.OS === 'web') {
                    window.alert('¡Gracias por tu compra en Vinilo Vibes! Tu pedido está en camino.');
                } else {
                    Alert.alert(
                        '¡Pedido realizado!',
                        'Gracias por tu compra en Vinilo Vibes. Tu pedido está en camino.'
                    );
                }
                router.replace('/'); // Redirige al catálogo tras finalizar la compra
            }
        );
    };

    const renderizarItem = ({ item }: { item: ItemCarrito }) => {
        const subtotal = item.vinilo.precio * item.cantidad;

        return (
            <View style={styles.tarjetaItem}>
            <Image source={obtenerImagenVinilo(item.vinilo.imagenKey)} style={styles.portada} />

            <View style={styles.infoItem}>
                <Text style={styles.titulo} numberOfLines={1}>
                    {item.vinilo.titulo}
                </Text>
                <Text style={styles.artista}>{item.vinilo.artista}</Text>
                <Text style={styles.precioUnitario}>
                  {item.vinilo.precio.toFixed(2)} € / ud. · Subtotal: {subtotal.toFixed(2)} €
                </Text>

                <View style={styles.filaControles}>
                    <View style={styles.selectorCantidad}>
                        <TouchableOpacity
                            style={styles.btnCantidad}
                            onPress={() => manejarRestar(item)}
                        >
                            <Text style={styles.textoBtnCantidad}>-</Text>
                        </TouchableOpacity>

                        <Text style={styles.textoCantidad}>{item.cantidad}</Text>

                        <TouchableOpacity
                            style={styles.btnCantidad}
                            onPress={() => aumentarCantidad(item.vinilo.id)}
                        >
                            <Text style={styles.textoBtnCantidad}>+</Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity onPress={() => manejarEliminar(item)}>
                        <Text style={styles.textoEliminar}>Eliminar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
        );
    };

    // Vista cuando el carrito está vacío
    if (items.length === 0) {
        return (
            <View style={styles.contenedorVacio}>
                <Text style={styles.tituloVacio}>Tu carrito está vacío</Text>
                <Text style={styles.subtituloVacio}>
                    Explora nuestro catálogo y añade tus vinilos favoritos.
                </Text>
                <TouchableOpacity style={styles.btnExplorar} onPress={() => router.replace('/')}>
                    <Text style={styles.textoBtnExplorar}>Volver al catálogo</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.contenedor}>
            <View style={styles.cabecera}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.enlaceVolver}>← Seguir comprando</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={manejarVaciar}>
                    <Text style={styles.textoVaciar}>Vaciar carrito</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={items}
                keyExtractor={(item) => item.vinilo.id}
                renderItem={renderizarItem}
                contentContainerStyle={styles.lista}
            />

            <View style={styles.panelResumen}>
                <View style={styles.filaTotal}>
                    <Text style={styles.etiquetaTotal}>Total ({totalArticulos} uds.):</Text>
                    <Text style={styles.valorTotal}>{totalPrecio.toFixed(2)} €</Text>
                </View>

                <TouchableOpacity
                    style={styles.btnFinalizar}
                    onPress={manejarFinalizarCompra}
                    activeOpacity={0.85}
                >
                    <Text style={styles.textoBtnFinalizar}>Finalizar compra</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

// Hoja de estilos
const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  cabecera: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  enlaceVolver: {
    fontSize: 15,
    fontWeight: '600',
    color: '#007AFF',
  },
  textoVaciar: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF3B30',
  },
  lista: {
    padding: 16,
    paddingBottom: 24,
  },
  tarjetaItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  portada: {
    width: 72,
    height: 72,
    borderRadius: 6,
    backgroundColor: '#E5E5EA',
  },
  infoItem: {
    flex: 1,
    marginLeft: 12,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  artista: {
    fontSize: 13,
    color: '#48484A',
    marginTop: 2,
  },
  precioUnitario: {
    fontSize: 13,
    fontWeight: '600',
    color: '#007AFF',
    marginTop: 4,
  },
  filaControles: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  selectorCantidad: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  btnCantidad: {
    backgroundColor: '#1C1C1E',
    width: 28,
    height: 28,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBtnCantidad: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  textoCantidad: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginHorizontal: 14,
  },
  textoEliminar: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FF3B30',
  },
  panelResumen: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  filaTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  etiquetaTotal: {
    fontSize: 16,
    color: '#3A3A3C',
    fontWeight: '600',
  },
  valorTotal: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  btnFinalizar: {
    backgroundColor: '#34C759',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBtnFinalizar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  contenedorVacio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F5F5F7',
  },
  tituloVacio: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  subtituloVacio: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 20,
  },
  btnExplorar: {
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 8,
  },
  textoBtnExplorar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});