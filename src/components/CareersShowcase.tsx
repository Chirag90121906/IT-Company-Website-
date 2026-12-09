import { ArrowUpRight } from 'lucide-react'
import { Words } from './WordReveal'

export function CareersShowcase() {
  return (
    <section className="careers-showcase" aria-labelledby="careers-showcase-title">
      <div className="careers-showcase-media media-zoom media-zoom-subtle" data-cine="clip" aria-hidden="true">
        <img
          src="/images/careers-team.webp"
          alt=""
          width={1568}
          height={672}
          loading="lazy"
          data-cine="parallax"
          data-parallax-amount="4"
        />
      </div>
      <div className="careers-showcase-copy">
        <div className="section-kicker">
          <span>CAREERS AT AETHERON</span>
          <span>FICTIONAL SAMPLE CONTENT</span>
        </div>
        <h2 id="careers-showcase-title">
          <Words text="Work that" />
          <br />
          <Words text="makes room" offset={2} />
          <br />
          <em>
            <Words text="for growth." offset={4} />
          </em>
        </h2>
        <p>
          Curiosity, craft, and people who like to think together. This section is fictional sample
          content for the demonstration and does not describe a real hiring programme.
        </p>
        <a className="button button-primary" href="#careers-roles">
          Explore sample roles <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  )
}
