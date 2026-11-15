import heroPhoto from '../assets/photos/hero-drill-pad.webp'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1 className="display anim d2">
            Equipment, parts &amp; safety for mining in Papua New Guinea
          </h1>
          <p className="lead anim d3">
            Trias Oceanic sources, supplies and distributes equipment for the mining and exploration
            industries. Fire suppression, drilling, safety and critical spare parts, delivered where
            operations need them.
          </p>
          <div className="cta-row anim d4">
            <a className="btn btn-copper" href="/contact/">
              Request a quote
            </a>
            <a className="btn btn-ghost" href="#brands">
              What we distribute
            </a>
          </div>
        </div>
      </div>

      <figure className="shot anim d3">
        <img
          src={heroPhoto}
          alt="Core drilling rig on an exploration pad in the rainforest highlands, drill rods stacked in the foreground"
          width="1536"
          height="1024"
          fetchPriority="high"
        />
      </figure>
    </section>
  )
}
