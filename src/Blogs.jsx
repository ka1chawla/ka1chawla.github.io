import { blogs } from './blogs.js'

export default function Blogs() {
  return (
    <main className="blogs-page">
      <header className="blogs-header">
        <h1 className="blogs-title">Blogs</h1>
      </header>

      <ul className="blogs-list">
        {blogs.map((blog) => (
          <li key={blog.slug}>
            <a className="blog-card" href={`#/blogs/${blog.slug}`}>
              <h2 className="blog-card-title">{blog.title}</h2>
              <p className="blog-card-desc">{blog.description}</p>
              <time className="blog-card-date" dateTime={blog.publishedAt}>
                {blog.publishedLabel}
              </time>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
