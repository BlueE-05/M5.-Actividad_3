import { useMemo, useState } from 'react';
import SearchBar from './components/SearchBar';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import { useComments } from './hooks/useComments';
import { usePosts } from './hooks/usePosts';
import type { Post } from './lib/api';
import PostForm from './components/PostForm';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const { filteredPosts, posts, loading, error } = usePosts(searchTerm);
  const { comments, loading: commentsLoading, error: commentsError } = useComments(selectedPost?.id ?? null);
  const [showForm, setShowForm] = useState(false);

  const stats = useMemo(() => {
    return {
      totalPosts: posts.length,
      filteredPosts: filteredPosts.length,
      selectedPostId: selectedPost?.id ?? 'Ninguno',
    };
  }, [posts.length, filteredPosts.length, selectedPost]);

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">Practica React + TypeScript</p>
        <div className="flex items-center gap-4">
          <h1>Explorador de publicaciones</h1>
          <button // que aparezca en el extremo derecho del header, con un margen a la izquierda. que sea menos largo en el alto
            onClick={() => {
              setShowForm(true);
            }}
            className="ml-auto rounded-md bg-indigo-600 px-3 py-1 text-sm font-semibold text-white shadow hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
            Crear Post
          </button>
        </div>
        <p>
          Consume una API publica con <code>fetch</code>, usa <code>useEffect</code> para cargar datos,
          filtra resultados con un formulario controlado y muestra comentarios de forma asincrona.
        </p>
      </header>

      {showForm && (
        <PostForm onClose={() => setShowForm(false)} isCreate={true} />
      )}

      <section className="stats-grid">
        <article className="stat-card">
          <span>Total de posts</span>
          <strong>{stats.totalPosts}</strong>
        </article>
        <article className="stat-card">
          <span>Posts filtrados</span>
          <strong>{stats.filteredPosts}</strong>
        </article>
        <article className="stat-card">
          <span>Post seleccionado</span>
          <strong>{stats.selectedPostId}</strong>
        </article>
      </section>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <section className="layout">
        <PostList
          posts={filteredPosts}
          selectedPostId={selectedPost?.id ?? null}
          onSelectPost={setSelectedPost}
          loading={loading}
          error={error}
        />
        <PostDetail
          post={selectedPost}
          comments={comments}
          commentsLoading={commentsLoading}
          commentsError={commentsError}
        />
      </section>
    </main >
  );
}
