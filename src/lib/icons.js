// Maps icon names used in src/data/* to lucide-react components.
// Register any new icon here before referencing it in data.
import { createElement } from 'react'
import {
  Award,
  BookOpen,
  Briefcase,
  Clapperboard,
  Code2,
  Eye,
  Gem,
  Hammer,
  Megaphone,
  Palette,
  PenTool,
  Rocket,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react'

const ICONS = {
  Award,
  BookOpen,
  Briefcase,
  Clapperboard,
  Code2,
  Eye,
  Gem,
  Hammer,
  Megaphone,
  Palette,
  PenTool,
  Rocket,
  Target,
  TrendingUp,
}

/** Renders a registered icon by name, e.g. <Icon name="Rocket" className="size-6" />. */
export function Icon({ name, ...props }) {
  return createElement(ICONS[name] ?? Sparkles, props)
}
