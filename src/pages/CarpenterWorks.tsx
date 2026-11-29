import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Img from '../components/Img'
import { ContactList, FaqList, PageHero, ProcessSteps, SectionHead } from '../components/Sections'
import { CONTACT, carpentryExtras, carpentryFaqs, carpentryServices, carpentrySteps, slug } from '../data'
import { AREAS } from '../seo'

const enquire = (service: string) =>
  `${CONTACT.whatsappBase}?text=${encodeURIComponent(`Hi SP Interior, I need a carpenter for ${service.toLowerCase()}. Please share details.`)}`

const WHY_US = [
  { icon: 'shield', title: 'Skilled in-house carpenters', text: 'Our own trained team, not random sub-contractors, on every job.' },
  { icon: 'clock', title: 'Quick site visits', text: 'A carpenter visits within 24–48 hours to measure and advise.' },
  { icon: 'check', title: 'Fixed, itemised quotes', text: 'Materials, hardware and labour listed up front. No surprises.' },
  { icon: 'sparkle', title: 'Neat, clean finish', text: 'Precise joinery, tidy installation and the site cleared after.' },
]

export default function CarpenterWorks() {
  return (
    <>
      <PageHero
        crumb="Carpenter Works"
        eyebrow="Carpenter works · Hyderabad"
        title="Professional Carpenter Works in Hyderabad"
        text="Custom furniture, modular kitchens, wardrobes, wooden doors and repairs, made and installed by SP Interior's own carpenters."
        image="/images/site-8.webp"
      />

      <section className="intro">
        <div className="container intro__grid">
          <div className="intro__media reveal">
            <Img
              src="/images/site-2.webp"
              alt="Wooden slat partition with lit display niches made by SP Interior carpenters"
              loading="lazy"
              sizes="(max-width: 960px) calc(100vw - 48px), 520px"
            />
          </div>
          <div className="intro__copy reveal">
            <p className="eyebrow">Carpenter works by SP Interior</p>
            <h2>Our Carpenter Works</h2>
            <p className="intro__lead">
              SP Interior Design &amp; Studio provides professional carpenter services, customized furniture, modular
              kitchens, wardrobe installation and home woodwork across Hyderabad. From a single loose hinge to a
              full-home furniture package, the same skilled team measures, makes and installs everything.
            </p>
            <ul className="intro__points">
              <li>
                <span className="intro__icon"><Icon name="saw" size={20} /></span>
                <strong>Made to measure</strong>
                <span>Every piece is built for your exact space and usage.</span>
              </li>
              <li>
                <span className="intro__icon"><Icon name="check" size={20} /></span>
                <strong>Quality materials</strong>
                <span>BWP plywood, HDHMR and branded soft-close hardware.</span>
              </li>
              <li>
                <span className="intro__icon"><Icon name="pin" size={20} /></span>
                <strong>Across Hyderabad</strong>
                <span>Based in Patancheru, serving the whole city.</span>
              </li>
            </ul>
            <a href={enquire('carpentry work')} target="_blank" rel="noopener noreferrer" className="btn btn--accent">
              <Icon name="whatsapp" size={18} /> WhatsApp enquiry
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="What our carpenters make"
            title="Custom woodwork for every room"
            sub="Real projects from our own sites. Pick a service or combine several for your home."
          />
          <div className="service-rows">
            {carpentryServices.map((s, i) => (
              <article
                key={s.title}
                id={slug(s.title)}
                className={`service-row reveal ${i % 2 ? 'service-row--flip' : ''}`}
              >
                <div className="service-row__media">
                  <Img src={s.image} alt={s.alt} loading="lazy" sizes="(max-width: 860px) calc(100vw - 48px), 640px" />
                </div>
                <div className="service-row__copy">
                  <span className="service__icon">
                    <Icon name="saw" size={26} />
                  </span>
                  <span className="service-row__num">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul className="checklist">
                    {s.points.map((p) => (
                      <li key={p}>
                        <Icon name="check" size={18} /> {p}
                      </li>
                    ))}
                  </ul>
                  <a href={enquire(s.title)} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    Enquire on WhatsApp <Icon name="arrow" size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section hs">
        <div className="container">
          <SectionHead
            eyebrow="Doors, repairs & more"
            title="Everyday carpentry, done properly"
            sub="Wooden doors, repairs, fittings and polish work, for homes, offices and shops."
          />
          <div className="hs__grid">
            {carpentryExtras.map((s, i) => (
              <article
                key={s.title}
                id={slug(s.title)}
                className="hs-card reveal"
                style={{ transitionDelay: `${(i % 4) * 70}ms` }}
              >
                <div className="hs-card__top">
                  <span className="hs-card__icon">
                    <Icon name={s.icon} size={26} />
                  </span>
                  <span className="hs-card__num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="hs-card__tasks">
                  {s.tasks.map((t) => (
                    <li key={t}>
                      <Icon name="check" size={15} /> {t}
                    </li>
                  ))}
                </ul>
                <a href={enquire(s.title)} target="_blank" rel="noopener noreferrer" className="hs-card__book">
                  Book a carpenter <Icon name="arrow" size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why SP Interior" title="Why choose our carpenters" />
          <div className="promises">
            {WHY_US.map((p, i) => (
              <article key={p.title} className="promise reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="service__icon">
                  <Icon name={p.icon} size={24} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section process process--light">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Booking a carpenter is simple" />
          <ProcessSteps steps={carpentrySteps} />
        </div>
      </section>

      <section className="section areas">
        <div className="container areas__grid">
          <div className="reveal">
            <p className="eyebrow">Areas we serve</p>
            <h2>Carpenter works across Hyderabad</h2>
            <p className="areas__lead">
              Looking for a carpenter near you? SP Interior's carpenters work in homes, offices and shops all over
              Hyderabad and Sangareddy, from our studio in Kistareddypet, Patancheru. We handle furniture making,
              modular kitchens, wardrobe installation, TV and pooja units, wooden doors and furniture repair in
              every area below.
            </p>
            <a href={enquire('carpentry work')} target="_blank" rel="noopener noreferrer" className="link-arrow">
              Book a carpenter in your area <Icon name="arrow" size={18} />
            </a>
          </div>
          <ul className="areas__list reveal">
            {AREAS.map((a) => (
              <li key={a}>
                <Icon name="pin" size={15} /> Carpenter in {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-wrap">
          <aside className="faq-aside reveal">
            <p className="eyebrow">FAQ</p>
            <h2>Carpenter works: common questions</h2>
            <p className="faq-aside__text">
              Quick answers about our carpentry services in Hyderabad. Need something specific? Send us a photo on
              WhatsApp.
            </p>
            <div className="faq-help">
              <strong>Need a carpenter?</strong>
              <span>Call or WhatsApp us. We're available all days.</span>
              <div className="faq-help__actions">
                <a href={enquire('carpentry work')} target="_blank" rel="noopener noreferrer" className="btn btn--accent">
                  WhatsApp enquiry
                </a>
                <a href={CONTACT.phoneHref} className="btn btn--outline">
                  <Icon name="phone" size={16} /> Call us
                </a>
              </div>
            </div>
          </aside>
          <FaqList items={carpentryFaqs} />
        </div>
      </section>

      <section className="section">
        <div className="container contact__grid">
          <div className="contact__info reveal">
            <p className="eyebrow">Contact</p>
            <h2>Book a carpenter in Hyderabad</h2>
            <p>
              Tell us about the job and we'll arrange a free site visit and quote. Visit our studio in Kistareddypet,
              Patancheru, or reach us by phone, WhatsApp or email.
            </p>
            <ContactList />
          </div>
          <div className="reveal">
            <div className="hs-band hs-band--stack">
              <div>
                <h3>Get a free carpentry quote</h3>
                <p>Send your requirement and photos on WhatsApp. We usually reply within minutes.</p>
              </div>
              <a href={enquire('carpentry work')} target="_blank" rel="noopener noreferrer" className="btn btn--accent">
                <Icon name="whatsapp" size={18} /> WhatsApp us
              </a>
            </div>
            <Link to="/services" className="link-arrow hs-band__more">
              See all our services <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
