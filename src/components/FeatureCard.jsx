export default function FeatureCard({ icon, label }) {
  return (
    <div className="icon-card">
      <i className={`fa-solid ${icon}`} />
      <h4>{label}</h4>
    </div>
  )
}
