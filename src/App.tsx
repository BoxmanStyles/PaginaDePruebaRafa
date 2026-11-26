import PostCard from './components/PostCard';
import type { Post } from './types';
import './App.css';

// Datos de prueba del blog (tipados con la interface Post)
const posts: Post[] = [
  {
    id: 1,
    titulo: 'Primer post del blog',
    fecha: '26 de noviembre de 2026',
    contenido:
      'Esta es una pagina de blog basica hecha con React y TypeScript para realizar pruebas.',
  },
  {
    id: 2,
    titulo: 'Trabajando con componentes',
    fecha: '26 de noviembre de 2026',
    contenido:
      'Cada entrada se muestra con el componente PostCard, que recibe un Post tipado como prop.',
  },
  {
    id: 3,
    titulo: 'Listas en React',
    fecha: '26 de noviembre de 2026',
    contenido:
      'Las entradas se recorren con map() y cada una lleva una key unica basada en su id.',
  },
];

function App() {
  return (
    <main className="blog">
      <header className="blog-header">
        <h1>Mi Blog de Pruebas</h1>
        <p>React + TypeScript con Vite</p>
      </header>

      <section className="blog-posts">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </section>
    </main>
  );
}

export default App;
