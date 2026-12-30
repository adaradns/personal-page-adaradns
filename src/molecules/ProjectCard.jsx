import { ExternalLink } from 'lucide-react'
import { Github } from '../atoms/BrandIcons'
import Button from '../atoms/Button'
import Tag from '../atoms/Tag'

export default function ProjectCard({ title, description, image, demoUrl, githubUrl, stack = [] }) {
  return (
    <article className="card flex flex-col h-full overflow-hidden transition-shadow duration-200">
      <div className="w-full h-48 bg-brand-50 overflow-hidden flex items-center justify-center">
        {image ? (
          <img
            src={image}
            alt={`Captura de pantalla de ${title}`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <span className="font-heading text-brand-300 text-5xl font-bold">
            {title.charAt(0).toUpperCase()}
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1 gap-4">
        <h3 className="font-heading font-semibold text-xl text-ink">{title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed flex-1">{description}</p>
        {stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {stack.map((tech) => (
              <Tag key={tech} className="text-xs">{tech}</Tag>
            ))}
          </div>
        )}
        <div className="flex gap-3 flex-wrap">
          <Button
            href={demoUrl}
            external={demoUrl !== '#'}
            variant="primary"
            size="sm"
            aria-label={`Ver demo de ${title}`}
          >
            <ExternalLink size={14} aria-hidden="true" />
            Ver demo
          </Button>
          <Button
            href={githubUrl}
            external
            variant="secondary"
            size="sm"
            aria-label={`Ver codigo de ${title} en GitHub`}
          >
            <Github size={14} aria-hidden="true" />
            GitHub
          </Button>
        </div>
      </div>
    </article>
  )
}
