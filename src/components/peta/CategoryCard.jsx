import { Button } from '../ui/button'
import { Icon, accentOf } from './ui'

export default function CategoryCard({ label, icon, accent, onClick, index = 0, expanded, controls }) {
  const a = accentOf(accent)
  return (
    <Button
      type="button"
      variant="ghost"
      onClick={onClick}
      aria-expanded={expanded}
      aria-controls={controls}
      className="rise card-soft h-auto min-w-0 whitespace-normal rounded-[1.25rem] p-2.5 md:p-3 flex flex-col items-center gap-1.5 text-center text-foreground font-normal hover:bg-transparent hover:-translate-y-0.5 hover:shadow-category-hover transition-all [&_svg]:size-5"
      style={{ animationDelay: `${80 + index * 40}ms` }}
    >
      <span className={`w-10 h-10 rounded-xl ${a.soft} ${a.text} grid place-items-center`}>
        <Icon name={icon} className="w-5 h-5" />
      </span>
      <span className="text-[10.5px] md:text-[11.5px] font-bold leading-tight text-foreground">{label}</span>
    </Button>
  )
}