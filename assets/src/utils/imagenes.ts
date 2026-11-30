import { ImageSourcePropType } from 'react-native';

export const IMAGENES_VINILOS: Record<string, ImageSourcePropType> = {
    vinilo1: require('../../assets/images/vinilo1.jpg'),
    vinilo2: require('../../assets/images/vinilo2.jpg'),
    vinilo3: require('../../assets/images/vinilo3.jpg'),
    vinilo4: require('../../assets/images/vinilo4.jpg'),
    vinilo5: require('../../assets/images/vinilo5.jpg'),
    vinilo6: require('../../assets/images/vinilo6.jpg'),
    vinilo7: require('../../assets/images/vinilo7.jpg'),
    vinilo8: require('../../assets/images/vinilo8.jpg'),
    vinilo9: require('../../assets/images/vinilo9.jpg'),
    vinilo10: require('../../assets/images/vinilo10.jpg')
};

export const obtenerImagenVinilo = (imagenKey: string): ImageSourcePropType => {
    return IMAGENES_VINILOS[imagenKey] || IMAGENES_VINILOS.vinilo1; // Devuelve una imagen por defecto si no se encuentra la clave
};