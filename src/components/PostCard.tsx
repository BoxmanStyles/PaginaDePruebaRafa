// Tarjeta de una entrada del blog (criterio 2: carpeta /src/components)
import type { Post } from '../types';

interface PostCardProps {
  post: Post;
}

function PostCard({ post }: PostCardProps) {
  return (
    <article className="post">
      <h2>{post.titulo}</h2>
      <p className="post-fecha">{post.fecha}</p>
      <p>{post.contenido}</p>
    </article>
  );
}

export default PostCard;
