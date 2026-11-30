const classes = ['iimg1', 'iimg3', 'iimg4', 'iimg2', 'iimg3', '']

export default function Gallery() {
  return (
    <section className="instagram-section reveal" id="gallery">
      <div className="instagram-content">
        <span className="sub-heading">FOLLOW US ON INSTAGRAM</span>
        <h2>Sweet moments <br />are saved as <br />memories.</h2>
        <div className="instagram-handle">
          <i className="fa-brands fa-instagram" />
          <span>@The Bun Run</span>
        </div>
      </div>
      <div className="instagram-gallery">
        {classes.map((className, i) => (
          <img key={i} className={className} src={`images/instagram/img${i + 1}.webp`}
            alt={`Bakery photo ${i + 1}`} loading="lazy" />
        ))}
      </div>
    </section>
  )
}
