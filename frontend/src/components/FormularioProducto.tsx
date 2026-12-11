import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { Producto } from '../types';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/productos';

interface FormularioProductoProps {
  onCreado: (producto: Producto) => void;
}

function FormularioProducto({ onCreado }: FormularioProductoProps) {
  const [nombre, setNombre] = useState<string>('');
  const [precio, setPrecio] = useState<string>('');
  const [mensaje, setMensaje] = useState<string>('');
  const [enviando, setEnviando] = useState<boolean>(false);

  // Validaciones: nombre con al menos 2 caracteres y precio numerico mayor que 0
  const nombreValido = nombre.trim().length >= 2;
  const precioNumero = Number(precio);
  const precioValido =
    precio.trim() !== '' && !Number.isNaN(precioNumero) && precioNumero > 0;
  const formularioValido = nombreValido && precioValido;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!formularioValido) return; // el boton ya esta deshabilitado; seguridad extra

    setEnviando(true);
    setMensaje('');
    try {
      const respuesta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre.trim(), precio: precioNumero }),
      });
      if (!respuesta.ok) throw new Error('Error del servidor');
      const creado: Producto = await respuesta.json();
      onCreado(creado);
      setNombre('');
      setPrecio('');
      setMensaje('Producto agregado al catalogo.');
    } catch {
      setMensaje('No se pudo conectar con el backend (puerto 3000).');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <label>
        Nombre
        <input
          type="text"
          value={nombre}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setNombre(e.target.value)}
        />
      </label>
      <label>
        Precio
        <input
          type="number"
          min="0"
          step="any"
          value={precio}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setPrecio(e.target.value)}
        />
      </label>
      {/* El boton queda atenuado hasta que el nombre y el precio sean validos */}
      <button type="submit" disabled={!formularioValido || enviando}>
        {enviando ? 'Enviando...' : 'Agregar producto'}
      </button>
      {mensaje !== '' && <p className="mensaje">{mensaje}</p>}
    </form>
  );
}

export default FormularioProducto;
