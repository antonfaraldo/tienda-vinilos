import React, { useState} from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    Image,
    StyleSheet,
} from 'react-native';

import vinilosData from '../data/vinilos.json';
import { Vinilo } from '../types/vinilo';
import { obtenerImagenVinilo } from '../utils/imagenes';
import { useCarrito } from '../context/CarritoContext';

interface CatalogoScreenProps {
    onSeleccionarVinilo: (vinilo: Vinilo) => void;
    onIrAlCarrito: () => void;
}

// Esta constante definde cuantos vinilos se muestran por pagina 
const ELEMENTOS_POR_PAGINA = 4;

export const CatalogoScreen: React.FC<CatalogoScreenProps> = ({ onSeleccionarVinilo, onIrAlCarrito }) => {
    // Obtenemos el total de artículos en el carrito desde el contexto
    const {totalArticulos} = useCarrito();
    // convertimos el json al tipo de array
    const todosLosVinilos: Vinilo[] = vinilosData;
    // Guarda el texto que el usuario escribe en el buscador
    const [textoInput, setTextoInput] = useState<string>('');
    // se guarda el texto solo cuando el usuario le da a buscar
    const [terminoBuscado, setTerminoBuscado] = useState<string>('');
    // Guarda la página actual que se está mostrando
    const [paginaActual, setPaginaActual] = useState<number>(1);
    // Filtra los vinilos según el término buscado
    const vinilosFiltrados = todosLosVinilos.filter((vinilo) => {
        const busqueda = terminoBuscado.trim().toLowerCase();
        // Si no hay término de búsqueda, mostramos todos los vinilos
        if (busqueda === '') return true;

        // Se comprueba si el termino esta conetenido en el titulo o en el artista del vinilo o descripcion
        const coincideTitulo = vinilo.titulo.toLowerCase().includes(busqueda);
        const coincideArtista = vinilo.artista.toLowerCase().includes(busqueda);
        const coincideDescripcion = vinilo.descripcion.toLowerCase().includes(busqueda);

        return coincideTitulo || coincideArtista || coincideDescripcion;
    });

    // Se calcula el numero total de paginas
    const totalPaginas = Math.max(1, Math.ceil(vinilosFiltrados.length / ELEMENTOS_POR_PAGINA));

    const indiceInicio = (paginaActual - 1) * ELEMENTOS_POR_PAGINA;
    const indiceFin = indiceInicio + ELEMENTOS_POR_PAGINA;
    const vinilosPaginados = vinilosFiltrados.slice(indiceInicio, indiceFin);

    // Función que se ejecuta al pulsar el btn de buscar
    const manejarBuscar = () => {
        setTerminoBuscado(textoInput);
        setPaginaActual(1); // Reinicia a la primera página al buscar
    };

    // Funcion para limpiar la busqueda
    const manejarLimpiar = () => {
        setTextoInput('');
        setTerminoBuscado('');
        setPaginaActual(1);
    };

    // Funcion para definir cada tarjeta individual
    const renderizarVinilo = ({ item}: { item: Vinilo }) => (
        <TouchableOpacity
        style={styles.tarjeta}
        onPress={() => onSeleccionarVinilo(item)} // Al pulsar la tarjeta, abrimos el detalle de ese disco
        activeOpacity={0.8}
        >
            <Image source={obtenerImagenVinilo(item.imagenKey)} style={styles.portada} />

            {/* Columna derecha con la info del vinilo */}
            <View style={styles.infoTarjeta}>
                <Text style={styles.titulo} numberOfLines={1}>
                    {item.titulo}
                </Text>
                <Text style={styles.artista}>{item.artista}</Text>
                <Text style={styles.subdatos}>
                    {item.anho} | {item.genero}
                </Text>
                <Text style={styles.precio}>${item.precio.toFixed(2)}</Text>
            </View>
        </TouchableOpacity>
    );
    return (
        <View style={styles.contenedor}>
            <View style={styles.cabecera}>
                <View style={styles.contenedorLogo}>
                    <MaterialCommunityIcons name="album" size={28} color="#007AFF" />
                    <Text style={styles.tituloApp}>Vinilo Vibes</Text>
                </View>
                <TouchableOpacity style={styles.btnCarrito} onPress={onIrAlCarrito}>
                    <Text style={styles.textoBtnCarrito}>🛒 Carrito ({totalArticulos})</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.buscador}>
                <TextInput
                    style={styles.inputBusqueda}
                    placeholder="Buscar por título, artista o descripción"
                    value={textoInput}
                    onChangeText={setTextoInput} // Actualiza solo el texto escrito
                 />
                <TouchableOpacity style={styles.btnBuscar} onPress={manejarBuscar}>
                    <Text style={styles.textoBtn}>Buscar</Text>
                </TouchableOpacity>
            </View>

            {terminoBuscado !== '' && (
                <View style={styles.barraFiltroActivo}>
                 <Text style={styles.textoFiltro}>
                    Resultados para: "{terminoBuscado}" ({vinilosFiltrados.length})
                 </Text>
                 <TouchableOpacity onPress={manejarLimpiar}>
                    <Text style={styles.textoLimpiar}>Ver Todos Limpiar</Text>
                 </TouchableOpacity>
                </View>
            )}
            
            <FlatList
                data={vinilosPaginados}
                keyExtractor={(item) => item.id}
                renderItem={renderizarVinilo}
                contentContainerStyle={styles.listaContenidos}
                ListEmptyComponent={
                    <Text style={styles.mensajeVacio}>No se encontraron vinilos que coincidan con la búsqueda.</Text>
                }
            />

            <View style={styles.paginacion}>
                <TouchableOpacity
                    style={[styles.btnPagina, paginaActual === 1 && styles.btnPaginaDeshabilitado]}
                    onPress={() => setPaginaActual((prev) => Math.max(1, prev - 1))}
                    disabled={paginaActual === 1}
                    >
                    <Text style={styles.textoBtnPagina}>Anterior</Text>
                    </TouchableOpacity>

                <Text style={styles.textoPagina}>
                    Página {paginaActual} de {totalPaginas}
                </Text>

                <TouchableOpacity
                    style={[styles.btnPagina, paginaActual === totalPaginas && styles.btnPaginaDeshabilitado]}
                    onPress={() => setPaginaActual((prev) => Math.min(totalPaginas, prev + 1))}
                    disabled={paginaActual === totalPaginas}
                >
                    <Text style={styles.textoBtnPagina}>Siguiente</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

// Hoja de estilos
const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#F5F5F7',
        paddingHorizontal: 16,
        paddingTop: 12,
    },
    cabecera: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    tituloApp: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1C1C1E',
    },
    btnCarrito: {
        backgroundColor: '#1C1C1E',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    textoBtnCarrito: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    buscador: {
        flexDirection: 'row',
        marginBottom: 10,
        gap: 8,
    },
    inputBusqueda: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D1D6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    },
    btnBuscar: {
        backgroundColor: '#007AFF',
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  textoBtn: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
    },
    barraFiltroActivo: {
        flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  textoFiltro: {
    fontSize: 13,
    color: '#3A3A3C',
    },
textoLimpiar: {
    fontSize: 13,
    color: '#007AFF',
    fontWeight: 'bold',
    },
    listaContenidos: {
        paddingBottom: 12,
    },
    tarjeta: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  portada: {
    width: 75,
    height: 75,
    borderRadius: 6,
    backgroundColor: '#E5E5EA',
  },
  infoTarjeta: {
    flex: 1,
    marginLeft: 12,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  artista: {
    fontSize: 14,
    color: '#48484A',
    marginTop: 2,
  },
  subdatos: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  precio: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 4,
  },
  mensajeVacio: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 15,
    color: '#8E8E93',
  },
  paginacion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  btnPagina: {
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  btnPaginaDeshabilitado: {
    backgroundColor: '#C7C7CC',
  },
  textoBtnPagina: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  textoPagina: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  contenedorLogo: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
},
});
