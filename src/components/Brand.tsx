import { Link } from 'react-router-dom'
import { Orbit } from 'lucide-react'

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link className="brand" to="/" aria-label="Aetheron home" onClick={onNavigate}>
      <span className="brand-symbol"><Orbit size={21} /></span>
      <span>AETHERON<span className="brand-dot">.</span></span>
    </Link>
  )
}
