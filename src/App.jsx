import { useEffect, useState } from 'react'
import About from './About.jsx'
import BlogPost from './BlogPost.jsx'
import Blogs from './Blogs.jsx'
import Home from './Home.jsx'
import LetsPlay from './LetsPlay.jsx'

function routeFromHash() {
  const h = window.location.hash.replace(/^#/, '') || '/'
  const path = h.startsWith('/') ? h : `/${h}`

  if (path === '/about' || path === 'about') return { name: 'about' }
  if (path === '/play' || path === 'play') return { name: 'play' }
  if (path === '/blogs' || path === 'blogs') return { name: 'blogs' }

  const blogMatch = path.match(/^\/blogs\/([^/]+)\/?$/)
  if (blogMatch) return { name: 'blog', slug: decodeURIComponent(blogMatch[1]) }

  return { name: 'home' }
}

export default function App() {
  const [route, setRoute] = useState(routeFromHash)

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <>
      <nav className="site-nav" aria-label="Site">
        <a className={`site-nav-link ${route.name === 'home' ? 'site-nav-link--current' : ''}`} href="#/">
          Home
        </a>
        <a
          className={`site-nav-link ${route.name === 'about' ? 'site-nav-link--current' : ''}`}
          href="#/about"
        >
          Meet Me
        </a>
        <a
          className={`site-nav-link ${route.name === 'blogs' || route.name === 'blog' ? 'site-nav-link--current' : ''}`}
          href="#/blogs"
        >
          Blogs
        </a>
        <a
          className={`site-nav-link ${route.name === 'play' ? 'site-nav-link--current' : ''}`}
          href="#/play"
        >
          Let&apos;s Play
        </a>
      </nav>
      {route.name === 'about' ? (
        <About />
      ) : route.name === 'blogs' ? (
        <Blogs />
      ) : route.name === 'blog' ? (
        <BlogPost slug={route.slug} />
      ) : route.name === 'play' ? (
        <LetsPlay />
      ) : (
        <Home />
      )}
    </>
  )
}
