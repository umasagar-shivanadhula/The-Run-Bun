import SocialIcons from './SocialIcons.jsx'

export default function ChefCard({ name, image }) {
  return (
    <div className="chef-card" tabIndex={0}>
      <img src={image} alt={name} loading="lazy" />
      <div className="chef-info">
        <h3>{name}</h3>
        <p>Decorator</p>
        <SocialIcons />
      </div>
    </div>
  )
}
