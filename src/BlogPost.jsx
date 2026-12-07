import { getBlogBySlug } from './blogs.js'
import SunOrientationPost from './posts/SunOrientationPost.jsx'

const POSTS = {
  'sun-orientation-indian-hemisphere': SunOrientationPost,
}

export default function BlogPost({ slug }) {
  const meta = getBlogBySlug(slug)
  const Post = POSTS[slug]

  if (!meta || !Post) {
    return (
      <main className="blogs-page">
        <p className="blog-missing">
          Blog not found.{' '}
          <a className="about-inline-link" href="#/blogs">
            Back to blogs
          </a>
        </p>
      </main>
    )
  }

  return (
    <main className="blogs-page blogs-page--post">
      <Post meta={meta} />
    </main>
  )
}
