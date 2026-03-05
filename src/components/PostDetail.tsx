import { deletePost, type Comment, type Post } from '../lib/api';
import { usePosts } from "../hooks/usePosts";
import { useState } from 'react';
import PostForm from './PostForm';

type PostDetailProps = {
  post: Post | null;
  comments: Comment[];
  commentsLoading: boolean;
  commentsError: string;
};

export default function PostDetail({ post, comments, commentsLoading, commentsError }: PostDetailProps) {
  const [showForm, setShowForm] = useState(false);

  if (!post) {
    return (
      <section className="panel detail-panel empty-state">
        <h2>Selecciona una publicacion</h2>
        <p>Haz clic en una tarjeta para ver el contenido completo y sus comentarios.</p>
      </section>
    );
  }

  return (
    <section className="panel detail-panel">
      <span className="post-card-id">Post #{post.id} | Usuario #{post.userId}</span>
      <h2>{post.title}</h2>
      <p className="detail-body">{post.body}</p>

      <div className='flex gap-4 mt-4'>
        <button
          onClick={() => {
            setShowForm(true);
          }}
          className="rounded-md bg-indigo-600 px-3 py-1 text-sm font-semibold text-white shadow hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
          Editar
        </button>
        <button
          onClick={async () => {
            if (post) {
              await deletePost(post.id);
            }
          }}
          className="rounded-md bg-red-600 px-3 py-1 text-sm font-semibold text-white shadow hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">
          Eliminar
        </button>
      </div>

      {showForm && (
        <PostForm onClose={() => setShowForm(false)} isCreate={false} postData={post} />
      )}

      <div className="comments-header">
        <h3>Comentarios</h3>
        <span>{comments.length}</span>
      </div>

      {commentsLoading ? <p>Cargando comentarios...</p> : null}
      {commentsError ? <p className="error-text">{commentsError}</p> : null}

      {!commentsLoading && !commentsError ? (
        <ul className="comment-list">
          {comments.map((comment) => (
            <li key={comment.id} className="comment-card">
              <strong>{comment.name}</strong>
              <span>{comment.email}</span>
              <p>{comment.body}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
