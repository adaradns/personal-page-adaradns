import Tag from '../atoms/Tag'

export default function SkillCategory({ label, skills, subcategories = [] }) {
  return (
    <div className="border-t border-slate-200 pt-6">
      <h3 className="font-heading font-bold text-lg text-ink mb-4">{label}</h3>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Tag key={skill}>{skill}</Tag>
        ))}
      </div>

      {subcategories.map((sub) => (
        <div key={sub.label} className="mt-5">
          <p className="mb-3 font-heading font-bold text-ink">{sub.label}</p>
          <div className="flex flex-wrap gap-2">
            {sub.skills.map((skill) => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
