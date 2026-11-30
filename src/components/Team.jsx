import ChefCard from './ChefCard.jsx'
import { chefs } from '../data/content.js'

export default function Team() {
  return (
    <section className="reveal" id="team">
      <div className="our-team">
        <div>
          <h3 className="team-label">Our Team</h3>
          <h2 className="team-title">Sweet Baker</h2>
        </div>
        <div><a href="#classes" className="join-us-button">Join Us</a></div>
      </div>
      <div className="our-chefs">
        {chefs.map((chef) => <ChefCard key={chef.name} {...chef} />)}
      </div>
    </section>
  )
}
