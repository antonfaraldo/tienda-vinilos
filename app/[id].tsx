import React, {useState} from 'react';
import{
    View,
    Text,
    Image,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import vinilosData from '../src/data/vinilos.json';
import { Vinilo } from '../src/types/vinilo';
import { obtenerImagenVinilo } from '../src/utils/imagenes';
import { useCarrito } from '../src/context/CarritoContext';

export default function DetalleViniloScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    // Se inicializa el router para poder navegar entre pantallas
    const router = useRouter();
    const { agregarAlCarrito, totalArticulos } = useCarrito();
    const [mensajeConfirmacion, setMensajeConfirmacion] = useState<boolean>(false);
    // se busca en el json el vinilo que tenga el id que se pasa por la url
    const todosLosVinilos: Vinilo[] = vinilosData;
    const vinilo = todosLosVinilos.find((item) => item.id === id);

    // pantalla de aviso si no se encuentra el vinilo
    if (!vinilo) {
        return (
            <View style={styles.contenedorError}>
                <Text style={styles.textoError}>Vinilo no encontrado</Text>
                <TouchableOpacity style={styles.btnVolver} onPress={() => router.back()}>
                    <Text style={styles.textoBtn}>Volver al catálogo</Text>
                </TouchableOpacity>
            </View>
        );
    }
// funcion que se ejecuta al pulsar el boton de añadir al carrito
const manejarAgregar = () => {
    agregarAlCarrito(vinilo);
    setMensajeConfirmacion(true);

    // Se oculta el mensaje verde a los 2 segundos
    setTimeout(() => {
        setMensajeConfirmacion(false);
    }, 2000);
};

return (
    <ScrollView contentContainerStyle={styles.contenedor}>
        <View style={styles.barraSuperior}>
            <TouchableOpacity onPress={() => router.back()}>
                <Text style={styles.enlaceVolver}>Volver</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnCarritoMini} onPress={() => router.push('/carrito')}>
                <Text style={styles.textoBtnCarritoMini}>🛒 Carrito ({totalArticulos})</Text>
            </TouchableOpacity>
        </View>

        <Image source={obtenerImagenVinilo(vinilo.imagenKey)} style={styles.portadaGrande} />

        <View style={styles.cabeceraDisco}>
            <Text style={styles.titulo}>{vinilo.titulo}</Text>
            <Text style={styles.artista}>{vinilo.artista}</Text>
            <Text style={styles.precio}>{vinilo.precio.toFixed(2)} €</Text>
         </View>

         <View style={styles.cajaFicha}>
            <Text style={styles.subtituloSeccion}>Ficha Técnica</Text>
            <Text style={styles.datoFicha}>• Año de lanzamiento: {vinilo.anho}</Text>
            <Text style={styles.datoFicha}>• Género: {vinilo.genero}</Text>
            <Text style={styles.datoFicha}>• Formato: {vinilo.formato}</Text>
            <Text style={styles.datoFicha}>• Sello discográfico: {vinilo.sello}</Text>
         </View>

         <View style={styles.cajaDescripcion}>
            <Text style={styles.subtituloSeccion}>Sobre este álbum</Text>
            <Text style={styles.descripcion}>{vinilo.descripcion}</Text>
         </View>

         {mensajeConfirmacion && (
            <View style={styles.bannerConfirmacion}>
            <Text style={styles.textoConfirmacion}>
                ✓ "{vinilo.titulo}" añadido a tu carrito
            </Text>
            </View>
        )}
        <TouchableOpacity style={styles.btnAgregar} onPress={manejarAgregar} activeOpacity={0.8}>
            <Text style={styles.textoBtnAgregar}>Añadir al carrito</Text>
        </TouchableOpacity>
    </ScrollView>
);
}

// hoja de estilos
const styles = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    backgroundColor: '#F5F5F7',
    padding: 16,
    paddingBottom: 32,
  },
  contenedorError: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F5F5F7',
  },
  textoError: {
    fontSize: 16,
    color: '#3A3A3C',
    marginBottom: 16,
  },
  barraSuperior: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  enlaceVolver: {
    fontSize: 15,
    fontWeight: '600',
    color: '#007AFF',
  },
  btnCarritoMini: {
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
  },
  textoBtnCarritoMini: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  portadaGrande: {
    width: '100%',
    height: 280,
    borderRadius: 12,
    backgroundColor: '#E5E5EA',
    resizeMode: 'contain',
    marginBottom: 16,
  },
  cabeceraDisco: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  artista: {
    fontSize: 16,
    color: '#48484A',
    marginTop: 4,
  },
  precio: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 8,
  },
  cajaFicha: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  subtituloSeccion: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  datoFicha: {
    fontSize: 14,
    color: '#3A3A3C',
    marginBottom: 4,
  },
  cajaDescripcion: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
  },
  descripcion: {
    fontSize: 14,
    lineHeight: 20,
    color: '#3A3A3C',
  },
  bannerConfirmacion: {
    backgroundColor: '#34C759',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
  },
  textoConfirmacion: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  btnAgregar: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBtnAgregar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  btnVolver: {
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  textoBtn: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
