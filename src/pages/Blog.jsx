import { useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import MainLayout from '../templates/MainLayout'
import SectionTitle from '../atoms/SectionTitle'
import Tag from '../atoms/Tag'
import { posts, formatDate } from '../data/posts'

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog | Adara'
  }, [])

  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <MainLayout>
      <section className="section-padding pt-32 md:pt-36" aria-label="Blog">
        <div className="container-max max-w-3xl">
          <SectionTitle subtitle="Cuento, sin tecnicismos, cómo pienso el software que construyo: qué cuido, por qué lo hago y qué tener en cuenta si estás por empezar un proyecto.">
            Blog
          </SectionTitle>

          <ul className="space-y-6" role="list">
            {sorted.map((post) => (
              <li key={post.slug}>
                <a
                  href={`/blog/${post.slug}`}
                  className="card block p-6 md:p-8 shadow-soft hover:shadow-lift hover:border-brand-200 transition-all duration-200 group"
                >
                  <time dateTime={post.date} className="text-sm font-semibold text-brand-700">
                    {formatDate(post.date)}
                  </time>
                  <h3 className="mt-2 font-heading text-2xl font-extrabold text-ink group-hover:text-brand-700 transition-colors duration-150">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{post.excerpt}</p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                      Leer
                      <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </MainLayout>
  )
}
