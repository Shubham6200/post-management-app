import React, { useEffect, useState } from 'react'
import { Post, PostCreate } from './types'

const API_BASE = 'http://localhost:8000'

export default function App() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fetchPosts = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE}/posts`)
      if (!res.ok) throw new Error(`Error ${res.status}`)
      const data: Post[] = await res.json()
      setPosts(data)
    } catch (err: any) {
      setError(err.message || 'Failed to fetch posts')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  const createPost = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) {
      setError('Title and body are required')
      return
    }
    setSubmitting(true)
    setError(null)
    const payload: PostCreate = { title: title.trim(), body: body.trim() }
    try {
      const res = await fetch(`${API_BASE}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.status !== 201) {
        const txt = await res.text()
        throw new Error(`Failed to create post (${res.status}): ${txt}`)
      }
      const created: Post = await res.json()
      setPosts(prev => [...prev, created])
      setTitle('')
      setBody('')
    } catch (err: any) {
      setError(err.message || 'Failed to create post')
    } finally {
      setSubmitting(false)
    }
  }

  const deletePost = async (id: number) => {
    if (!confirm('Delete this post?')) return
    try {
      const res = await fetch(`${API_BASE}/posts/${id}`, { method: 'DELETE' })
      if (res.status === 204) {
        setPosts(prev => prev.filter(p => p.id !== id))
      } else if (res.status === 404) {
        setError('Post not found')
      } else {
        const txt = await res.text()
        throw new Error(`Delete failed (${res.status}): ${txt}`)
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete post')
    }
  }

  return (
    <div style={{ maxWidth: 800, margin: '24px auto', padding: 16, fontFamily: 'Arial, sans-serif' }}>
      <h1>Posts</h1>

      <section style={{ marginBottom: 24 }}>
        <h2>Create Post</h2>
        <form onSubmit={createPost} style={{ display: 'grid', gap: 8 }}>
          <input
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            disabled={submitting}
            style={{ padding: 8, fontSize: 16 }}
          />
          <textarea
            placeholder="Body"
            value={body}
            onChange={e => setBody(e.target.value)}
            disabled={submitting}
            rows={4}
            style={{ padding: 8, fontSize: 16 }}
          />
          <div>
            <button type="submit" disabled={submitting} style={{ padding: '8px 12px' }}>
              {submitting ? 'Submitting...' : 'Create'}
            </button>
          </div>
        </form>
      </section>

      <section>
        <h2>All Posts</h2>
        {loading && <div>Loading posts...</div>}
        {error && <div style={{ color: 'red' }}>{error}</div>}
        {!loading && posts.length === 0 && <div>No posts yet</div>}
        <div style={{ display: 'grid', gap: 12, marginTop: 12 }}>
          {posts.map(p => (
            <div key={p.id} style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6 }}>
              <h3 style={{ margin: '0 0 6px' }}>{p.title}</h3>
              <p style={{ margin: '0 0 8px' }}>{p.body}</p>
              <button onClick={() => deletePost(p.id)} style={{ padding: '6px 10px' }}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
