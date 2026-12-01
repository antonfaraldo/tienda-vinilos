export interface Vinilo {
    id: string;
    titulo: string;
    artista: string;
    precio: number;
    descripcion: string;
    anho: number;
    genero: string;
    formato: string;
    imagenKey: string; // Clave para acceder a la imagen en IMAGENES_VINILOS
}

export interface ItemCarrito {
    vinilo: Vinilo;
    cantidad: number;
}