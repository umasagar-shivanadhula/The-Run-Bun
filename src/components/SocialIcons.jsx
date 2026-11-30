import { socials } from '../data/content.js'

export default function SocialIcons() {
  return (
    <div className="social-icons">
      {socials.map((s) => (
        <a href="#home" key={s} aria-label={s}><i className={`fa-brands fa-${s}`} /></a>
      ))}
    </div>
  )
}
