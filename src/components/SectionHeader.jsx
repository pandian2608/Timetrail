import { reveal } from '../utils/reveal'
export default function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="section-header" ref={reveal} data-reveal>
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
