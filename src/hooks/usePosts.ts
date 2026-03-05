import { useEffect, useMemo, useState } from 'react';
import { fetchPosts, updatePost, createPost, deletePost, type Post, type PostInput } from '../lib/api';

export function usePosts(searchTerm: string) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadPosts() {
      try {
        setLoading(true);
        setError('');
        const data = await fetchPosts();
        if (active) setPosts(data);
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Error al cargar posts');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadPosts();

    return () => {
      active = false;
    };
  }, []);

  async function createNewPost(input: PostInput) {
    try {
      setSaving(true);
      const newPost = await createPost(input);
      setPosts((prev) => [newPost, ...prev]);
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : 'Error al crear post');
    } finally {
      setSaving(false);
    }
  }

  async function editPost(postId: number, postData: PostInput) {
    try {
      setSaving(true);
      const updatedPost = await updatePost(postId, postData);
      setPosts((prev) =>
        prev.map((post) => (post.id === updatedPost.id ? updatedPost : post))
      );
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Error al actualizar post');
    } finally {
      setSaving(false);
    }
  }

  async function removePost(postId: number) {
    try {
      setSaving(true);
      await deletePost(postId);
      setPosts((prev) => prev.filter((post) => post.id !== postId));
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Error al eliminar post');
    } finally {
      setSaving(false);
    }
  }

  const filteredPosts = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    if (!normalized) return posts;

    return posts.filter((post) => post.title.toLowerCase().includes(normalized));
  }, [posts, searchTerm]);

  return {
    posts,
    filteredPosts,
    loading,
    error,
    saving,
    createNewPost,
    editPost,
    removePost,
  };
}