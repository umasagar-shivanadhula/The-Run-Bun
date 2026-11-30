export default function Hero({ onSpecialClick }) {
  return (
    <section className="hero_container" id="home">
      <div className="hero_subc1">
        <div className="content">
          <p>Freshly baked,<br />Instantly Loved.</p>
          <button type="button" onClick={onSpecialClick}>See Today's Special</button>
        </div>
      </div>
    </section>
  )
}
