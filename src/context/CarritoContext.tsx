import React, { createContext, useContext, useState, ReactNode } from 'react';

import { Vinilo, ItemCarrito } from '../types/vinilo';

// Definimos qué datos y funciones va a exponer nuestro contexto a toda la aplicación.
interface CarritoContextType {
  items: ItemCarrito[];                        // Lista de vinilos con su cantidad actual
  agregarAlCarrito: (vinilo: Vinilo) => void;  // Añade un disco o suma +1 si ya estaba
  aumentarCantidad: (viniloId: string) => void;// Suma +1 a un disco ya presente en el carrito
  disminuirCantidad: (viniloId: string) => void;// Resta -1 (si llega a 0, lo quita)
  eliminarDelCarrito: (viniloId: string) => void;// Elimina por completo un vinilo del carrito
  vaciarCarrito: () => void;                   // Borra todos los vinilos del carrito de golpe
  totalPrecio: number;                         // Suma económica total de todo el carrito
  totalArticulos: number;                      // Número total de unidades físicas en el carrito
}

// Creamos el contexto inicialmente como "undefined" porque aún no ha sido envuelto por el Provider.
const CarritoContext = createContext<CarritoContextType | undefined>(undefined);

// Creamos el componente Proveedor (Provider) que envolverá nuestra app en App.tsx.
// Todo componente que esté dentro de {children} tendrá acceso directo al carrito.
export const CarritoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Estado principal: un array de ItemCarrito que empieza vacío ([]).
  const [items, setItems] = useState<ItemCarrito[]>([]);

  // 1. Función para añadir un vinilo desde la pantalla de Detalle
  const agregarAlCarrito = (vinilo: Vinilo) => {
    setItems((prevItems) => {
      // Comprobamos si ese vinilo (por su id) ya existe en el carrito
      const indiceExistente = prevItems.findIndex((item) => item.vinilo.id === vinilo.id);

      if (indiceExistente !== -1) {
        // Si ya estaba en el carrito, creamos una copia del array y sumamos 1 a su cantidad
        const copiaActualizada = [...prevItems];
        copiaActualizada[indiceExistente] = {
          ...copiaActualizada[indiceExistente],
          cantidad: copiaActualizada[indiceExistente].cantidad + 1,
        };
        return copiaActualizada;
      }

      // Si es la primera vez que se añade, lo agregamos al final del array con cantidad: 1
      return [...prevItems, { vinilo, cantidad: 1 }];
    });
  };

  // 2. Función para aumentar en +1 la cantidad de un producto desde la pantalla de Carrito
  const aumentarCantidad = (viniloId: string) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.vinilo.id === viniloId
          ? { ...item, cantidad: item.cantidad + 1 } // Si coincide el ID, sumamos 1
          : item                                      // Si no coincide, lo dejamos igual
      )
    );
  };

  // 3. Función para disminuir en -1 la cantidad de un producto desde la pantalla de Carrito
  const disminuirCantidad = (viniloId: string) => {
    setItems((prevItems) =>
      prevItems
        .map((item) =>
          item.vinilo.id === viniloId
            ? { ...item, cantidad: item.cantidad - 1 } // Restamos 1 unidad
            : item
        )
        // Filtramos para que si la cantidad llega a 0, el producto desaparezca del carrito
        .filter((item) => item.cantidad > 0)
    );
  };

  // 4. Función para eliminar una línea entera de producto (se llamará tras confirmar en Alert.alert)
  const eliminarDelCarrito = (viniloId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.vinilo.id !== viniloId));
  };

  // 5. Función para vaciar toda la cesta (se llamará tras confirmar en Alert.alert)
  const vaciarCarrito = () => {
    setItems([]);
  };

  // Cálculo dinámico del precio total: recorre todos los items sumando (precio * cantidad)
  const totalPrecio = items.reduce(
    (acumulado, item) => acumulado + item.vinilo.precio * item.cantidad,
    0 // Valor inicial del acumulador: 0 euros
  );

  // Cálculo dinámico del número total de discos físicos en la cesta (útil para mostrar un badge)
  const totalArticulos = items.reduce((acumulado, item) => acumulado + item.cantidad, 0);

  // Devolvemos el Provider inyectando todos los valores y funciones hacia los componentes hijos
  return (
    <CarritoContext.Provider
      value={{
        items,
        agregarAlCarrito,
        aumentarCantidad,
        disminuirCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
        totalPrecio,
        totalArticulos,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};

// Hook personalizado (useCarrito) para consumir este contexto de forma limpia y segura.
// Así en las pantallas solo escribiremos: const { items, agregarAlCarrito } = useCarrito();
export const useCarrito = (): CarritoContextType => {
  const context = useContext(CarritoContext);
  if (!context) {
    throw new Error('useCarrito debe usarse dentro de un CarritoProvider');
  }
  return context;
};