import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import type { Producto } from './types';
import Hero from './components/Hero';
import FormularioProducto from './components/FormularioProducto';
import Catalogo from './components/Catalogo';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/productos';

function App() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [busqueda, setBusqueda] = useState<string>('');
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  // Carga inicial del catalogo desde el backend NestJS (conectado a Neon)
  useEffect(() => {
    const cargar = async (): Promise<void> => {
      setCargando(true);
      setError('');
      try {
        const respuesta = await fetch(API_URL);
        if (!respuesta.ok) throw new Error('Error del servidor');
        const datos: Producto[] = await respuesta.json();
        setProductos(datos);
      } catch {
        setError('No se pudo conectar con el backend (NestJS en el puerto 3000).');
      } finally {
        setCargando(false);
      }
    };
    void cargar();
  }, []);

  // Agrega en vivo el producto devuelto por el POST
  const agregarProducto = (producto: Producto): void => {
    setProductos((prev) => [...prev, producto]);
  };

  // Elimina en la base (DELETE) y actualiza la lista
  const eliminarProducto = async (id: number): Promise<void> => {
    try {
      const respuesta = await fetch(API_URL + '/' + id, { method: 'DELETE' });
      if (!respuesta.ok) throw new Error('Error del servidor');
      setProductos((prev) => prev.filter((p) => p.id !== id));
    } catch {
      setError('No se pudo eliminar el producto.');
    }
  };

  // Busqueda reactiva con normalizacion de texto
  const termino = busqueda.toLowerCase().trim();
  const filtrados = productos.filter((p) => p.nombre.toLowerCase().includes(termino));

  return (
    <>
      <Hero />
      <main className="contenido">
        <h2>Agregar producto</h2>
        <FormularioProducto onCreado={agregarProducto} />

        <h2>Catalogo</h2>
        <input
          type="text"
          className="buscador"
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setBusqueda(e.target.value)}
        />

        {cargando && <p className="aviso">Cargando productos...</p>}
        {error !== '' && <p className="aviso aviso-error">{error}</p>}
        {!cargando && error === '' && (
          <Catalogo productos={filtrados} onEliminar={eliminarProducto} />
        )}
      </main>
    </>
  );
}

export default App;
