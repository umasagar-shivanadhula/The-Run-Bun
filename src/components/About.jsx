import FeatureCard from './FeatureCard.jsx'
import { features } from '../data/content.js'

export default function About() {
  return (
    <section className="about-container reveal" id="about">
      <div className="about_subc1">
        <p className="a-c-p1">ABOUT THE BUN RUN</p>
        <h2 className="a-c-p2">Freshly Baked Happiness, Every Single Day</h2>
        <p className="a-c-p3">
          At The Bun Run, we believe every bake should bring a smile. From soft buns and buttery
          croissants to rich cakes and handcrafted pastries, everything is prepared fresh each day
          using quality ingredients and a passion for baking. Our goal is simple: create treats that
          feel warm, comforting, and unforgettable. Whether you're grabbing a quick morning pastry,
          celebrating a special occasion, or satisfying a late-night craving, The Bun Run is here to
          make every bite worth the run.
        </p>
      </div>
      <div className="bakery-icons">
        {features.map(([icon, label]) => <FeatureCard key={label} icon={icon} label={label} />)}
      </div>
    </section>
  )
}
