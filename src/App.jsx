import Home from './pages/Home'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'

// Ruteo minimo por pathname (vercel.json reescribe todo a index.html).
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/blog') return <Blog />

  const match = path.match(/^\/blog\/([^/]+)$/)
  if (match) return <BlogPost slug={decodeURIComponent(match[1])} />

  return <Home />
}
