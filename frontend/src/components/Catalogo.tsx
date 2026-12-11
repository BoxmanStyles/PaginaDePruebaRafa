import type { Producto } from '../types';

interface CatalogoProps {
  productos: Producto[];
  onEliminar: (id: number) => void;
}

function Catalogo({ productos, onEliminar }: CatalogoProps) {
  if (productos.length === 0) {
    return <p className="aviso">No hay productos que coincidan.</p>;
  }

  return (
    <section className="grid">
      {productos.map((p) => (
        <article key={p.id} className="tarjeta">
          <h3>{p.nombre}</h3>
          <p className="precio">${p.precio}</p>
          <button
            type="button"
            className="btn-eliminar"
            onClick={() => onEliminar(p.id)}
          >
            Eliminar
          </button>
        </article>
      ))}
    </section>
  );
}

export default Catalogo;
