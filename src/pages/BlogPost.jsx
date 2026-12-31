import { useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import MainLayout from '../templates/MainLayout'
import Tag from '../atoms/Tag'
import Button from '../atoms/Button'
import { getPost, formatDate } from '../data/posts'

function Block({ block }) {
  switch (block.type) {
    case 'p':
      if (!block.parts) return <p>{block.text}</p>
      return (
        <p>
          {block.parts.map((part, i) =>
            typeof part === 'string' ? (
              part
            ) : (
              <a
                key={i}
                href={part.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-600"
              >
                {part.text}
              </a>
            ),
          )}
        </p>
      )
    case 'list':
      return (
        <ul className="space-y-4 pl-1" role="list">
          {block.items.map((item) => (
            <li key={item.term} className="flex gap-3">
              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />
              <span>
                <strong className="font-bold text-ink">{item.term}:</strong> {item.text}
              </span>
            </li>
          ))}
        </ul>
      )
    case 'quote':
      return (
        <blockquote className="border-l-4 border-brand-400 pl-5 font-heading text-2xl font-extrabold text-ink">
          {block.text}
        </blockquote>
      )
    case 'cta':
      return (
        <div className="card mt-4 p-6 md:p-8 bg-brand-50 border-brand-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-semibold text-ink">{block.text}</p>
          <Button href={block.href} variant="primary">
            {block.linkLabel}
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      )
    default:
      return null
  }
}

export default function BlogPost({ slug }) {
  const post = getPost(slug)

  useEffect(() => {
    document.title = post ? `${post.title} | Adara` : 'Artículo no encontrado | Adara'
  }, [post])

  return (
    <MainLayout>
      <article className="section-padding pt-32 md:pt-36">
        <div className="container-max max-w-3xl">
          <a
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand-700 transition-colors duration-150"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Volver al blog
          </a>

          {post ? (
            <>
              <header className="mt-8 mb-10">
                <time dateTime={post.date} className="text-sm font-semibold text-brand-700">
                  {formatDate(post.date)}
                </time>
                <h1 className="mt-2 font-heading text-4xl md:text-5xl font-extrabold text-ink leading-tight">
                  {post.title}
                </h1>
                <div className="mt-5 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </header>

              <div className="space-y-6 text-lg leading-relaxed text-slate-700">
                {post.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </div>
            </>
          ) : (
            <div className="mt-8">
              <h1 className="font-heading text-3xl font-extrabold text-ink">Artículo no encontrado</h1>
              <p className="mt-4 text-lg text-slate-600">
                Puede que el enlace esté mal o que el artículo ya no exista.
              </p>
            </div>
          )}
        </div>
      </article>
    </MainLayout>
  )
}
