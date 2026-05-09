import React, { useState } from 'react';
import useReveal from '../hooks/useReveal';

const Home = () => {
  useReveal();
  const [activeStage, setActiveStage] = useState(0);

  const journey = [
    { year: "2015", title: "The Beginning", desc: "LearnSpace Digital was founded in a small garage in Hyderabad, starting with a vision to revolutionize digital growth." },
    { year: "2018", title: "First 100 Clients", desc: "Reached a major milestone and expanded our team to 20 experts, moving to our first official headquarters." },
    { year: "2021", title: "Global Expansion", desc: "Opened our first international office and launched our proprietary SaaS platform for data-driven marketing." },
    { year: "2026", title: "Industry Leader", desc: "Recognized as the #1 boutique marketing agency for ROI-driven strategies, serving clients worldwide." }
  ];

  return (
    <main>
      <section id="home" className="hero-modern">
        <div className="modern-grid-overlay"></div>

        <div className="reveal fade-up" style={{ marginBottom: '40px', zIndex: 2 }}>
          <span className="badge"
            style={{ background: 'rgba(168, 85, 247, 0.1)', color: 'var(--neon-purple)', border: '1px solid rgba(168, 85, 247, 0.2)', borderRadius: '50px', padding: '8px 20px', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.8rem' }}>
            LearnSpace Digital
          </span>
        </div>

        <div className="hero-modern-wrapper">
          <div className="hero-modern-content">
            <h1 className="reveal mask-reveal">
              Fueling brands with <span className="accent-text">Innovation</span>
            </h1>

            <div className="hero-modern-btns reveal fade-up" style={{ transitionDelay: '0.4s' }}>
              <a href="/contact" className="btn btn-modern-white magnetic">Get started - for free</a>
              <a href="/services" className="btn btn-modern-dark magnetic">Discover LearnSpace</a>
            </div>
          </div>

          <div className="hero-orbit-container reveal fade-right" style={{ transitionDelay: '0.6s' }}>
            <div className="orbiting-skills">
              <div className="center-logo">
                <i className="fa-solid fa-chart-line"></i>
              </div>

              <div className="orbit orbit-inner">
                <div className="skill-icon" title="SEO"><i className="fa-solid fa-magnifying-glass"></i></div>
                <div className="skill-icon" title="Content Marketing"><i className="fa-solid fa-pen-nib"></i></div>
                <div className="skill-icon" title="Email Marketing"><i className="fa-solid fa-envelope-open-text"></i></div>
              </div>

              <div className="orbit orbit-middle">
                <div className="skill-icon" title="Social Media"><i className="fa-brands fa-instagram"></i></div>
                <div className="skill-icon" title="Web Design"><i className="fa-solid fa-code"></i></div>
                <div className="skill-icon" title="PPC Advertising"><i className="fa-solid fa-bullhorn"></i></div>
                <div className="skill-icon" title="Analytics"><i className="fa-solid fa-chart-pie"></i></div>
              </div>

              <div className="orbit orbit-outer">
                <div className="skill-icon" title="Strategy"><i className="fa-solid fa-lightbulb"></i></div>
                <div className="skill-icon" title="Branding"><i className="fa-solid fa-fingerprint"></i></div>
                <div className="skill-icon" title="Growth"><i className="fa-solid fa-rocket"></i></div>
                <div className="skill-icon" title="Video Marketing"><i className="fa-solid fa-video"></i></div>
                <div className="skill-icon" title="E-commerce"><i className="fa-solid fa-bag-shopping"></i></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider divider-with-text divider-gradient reveal fade-in-up">
        <span className="divider-text">Our Expertise</span>
      </div>

      <section className="why-choose reveal bg-soft-1">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">What sets us apart from the competition.</p>

          <div className="features-grid stagger-container">
            {[
              { icon: 'fa-users-gear', title: 'Expert Team', desc: 'Certified professionals with years of industry experience.' },
              { icon: 'fa-chart-pie', title: 'Data-Driven', desc: 'We make decisions based on analytics, not guesswork.' },
              { icon: 'fa-tags', title: 'Affordable Pricing', desc: 'Premium services tailored to fit your budget.' },
              { icon: 'fa-headset', title: '24/7 Support', desc: 'Dedicated account managers always ready to help.' },
              { icon: 'fa-lightbulb', title: 'Custom Solutions', desc: 'Tailored strategies built specifically for your business goals.' },
              { icon: 'fa-file-lines', title: 'Transparent Reporting', desc: 'Real-time dashboards and detailed monthly performance reports.' }
            ].map((feature, idx) => (
              <div key={idx} className="feature-item">
                <div className="feature-icon-box"><i className={`fa-solid ${feature.icon}`}></i></div>
                <div className="feature-text">
                  <h3>{feature.title}</h3>
                  <p className="text-muted">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider divider-with-text reveal fade-in-up">
        <span className="divider-text">Our History</span>
      </div>
      <section className="timeline-section bg-soft-1" style={{ padding: '100px 0', position: 'relative', zIndex: 1 }}>
        <div className="container">
          <h2 className="section-title">Our Journey</h2>
          <p className="section-subtitle">How we became a leader in digital marketing.</p>
          <div className="funnel-journey-wrapper">
            <div className="funnel-viz-container">
              <div className="funnel-viz">
                {journey.map((_, idx) => (
                  <div key={idx} className={`funnel-stage stage-${idx} ${activeStage === idx ? 'active' : ''}`} style={{ '--stage-index': idx }} onClick={() => setActiveStage(idx)}>
                    <div className="funnel-ring"></div>
                    <div className="stage-label"><i className="fa-solid fa-arrow-down"></i></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="funnel-menu">
              {journey.map((item, idx) => (
                <div key={idx} className={`funnel-item ${activeStage === idx ? 'active' : ''}`} data-index={idx} onClick={() => setActiveStage(idx)}>
                  <div className="funnel-item-header">
                    <span className="funnel-year">{item.year}</span>
                    <h4>{item.title}</h4>
                  </div>
                  <div className="funnel-item-content">
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider divider-with-text reveal fade-in-up">
        <span className="divider-text">Client Love</span>
      </div>
      <section className="testimonials reveal bg-soft-1">
        <div className="container">
          <h2 className="section-title">Client Feedback</h2>
          <p className="section-subtitle">Don't just take our word for it.</p>

          <div className="testimonial-slider">
            <div className="testimonial-track">
              {[
                { name: "Georgia Voll", role: "CEO, TechFlow", text: "Elevate Digital completely transformed our online presence. Our leads have tripled in just 3 months!" },
                { name: "Stephen Hawking", role: "Founder, UrbanWear", text: "Professional, responsive, and results-driven. These guys know what they are doing. Highly recommended." },
                { name: "Ellyse Perry", role: "Director, GreenSpace", text: "The ROI we've seen from their PPC campaigns has been incredible. Best investment we've made this year." },
                { name: "Lauren Bell", role: "Marketing Director, NextGen", text: "Our traffic has increased by 200% since we started working with them. The team is knowledgeable and responsive." },
                { name: "David Warner", role: "Founder, EcoLife", text: "Finally an agency that understands our niche market. Their content strategy is spot on." },
                { name: "James Anderson", role: "CEO, Sparkly", text: "The best digital marketing agency we've ever worked with. Their attention to detail is second to none." },
                // Duplicated for infinite loop
                { name: "Georgia Voll", role: "CEO, TechFlow", text: "Elevate Digital completely transformed our online presence. Our leads have tripled in just 3 months!" },
                { name: "Stephen Hawking", role: "Founder, UrbanWear", text: "Professional, responsive, and results-driven. These guys know what they are doing. Highly recommended." },
                { name: "Ellyse Perry", role: "Director, GreenSpace", text: "The ROI we've seen from their PPC campaigns has been incredible. Best investment we've made this year." },
                { name: "Lauren Bell", role: "Marketing Director, NextGen", text: "Our traffic has increased by 200% since we started working with them. The team is knowledgeable and responsive." },
                { name: "David Warner", role: "Founder, EcoLife", text: "Finally an agency that understands our niche market. Their content strategy is spot on." },
                { name: "James Anderson", role: "CEO, Sparkly", text: "The best digital marketing agency we've ever worked with. Their attention to detail is second to none." }
              ].map((review, idx) => (
                <div key={idx} className="review-card">
                  <div className="stars">
                    <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                  </div>
                  <p>"{review.text}"</p>
                  <div className="client-info">
                    <div>
                      <h4>{review.name}</h4>
                      <small className="text-muted">{review.role}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider divider-with-text reveal fade-in-up">
        <span className="divider-text">Get In Touch</span>
      </div>
      <section id="contact" className="contact reveal bg-soft-1">
        <div className="container">
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle">Let's start a conversation.</p>

          <div className="contact-wrapper">
            <div className="contact-info">
              <h3>Get In Touch</h3>
              <p>Have questions? Send us a message and we'll respond within 24 hours.</p>

              <div style={{ marginBottom: '20px' }}>
                <i className="fa-solid fa-location-dot" style={{ color: 'var(--secondary-color)', width: '25px' }}></i>
                <span>123 Market St, San Francisco, CA 94105</span>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <i className="fa-solid fa-phone" style={{ color: 'var(--primary-color)', width: '25px' }}></i>
                <span>+1 (555) 000-0000</span>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <i className="fa-solid fa-envelope" style={{ color: 'var(--neon-cyan)', width: '25px' }}></i>
                <span>hello@learnspacedigital.com</span>
              </div>

              <div style={{ marginTop: '40px' }}>
                <h4 style={{ marginBottom: '15px' }}>Follow Us</h4>
                <div className="social-icons">
                  <a href="#" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
                  <a href="#" className="social-icon"><i className="fa-brands fa-facebook-f"></i></a>
                  <a href="#" className="social-icon"><i className="fa-brands fa-linkedin-in"></i></a>
                  <a href="#" className="social-icon"><i className="fa-brands fa-twitter"></i></a>
                </div>
              </div>
            </div>

            <div className="contact-form-box">
              <form>
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <input type="tel" placeholder="Phone Number" />
                </div>
                <div className="form-group">
                  <textarea rows="4" placeholder="How can we help you?" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div className="divider divider-with-text reveal fade-in-up">
        <span className="divider-text">FAQ</span>
      </div>
      <section className="faq-section reveal bg-soft-1">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Find answers to the most common questions about our services and process.</p>

          <div className="faq-container">
            <div className="faq-list">
              {[
                { q: "How long does it take to see results from SEO?", a: "Typically, it takes 3 to 6 months to see significant improvements in search rankings. However, this depends on the competitiveness of your industry and the current state of your website. We focus on sustainable, long-term growth." },
                { q: "What makes LearnSpace Digital different from other agencies?", a: "We combine data-driven strategies with creative excellence. Unlike large agencies, we provide personalized attention and transparent reporting, ensuring you know exactly where your investment is going and how it's performing." },
                { q: "Can you handle both small businesses and large enterprises?", a: "Yes, we have a flexible approach that allows us to scale our services according to your needs. Whether you're a local startup or a multi-national corporation, we tailor our strategies to meet your specific goals." },
                { q: "Do you provide monthly reports on performance?", a: "Absolutely. We believe in full transparency. Every month, you'll receive a detailed report covering key metrics, progress toward goals, and our roadmap for the upcoming weeks." }
              ].map((faq, idx) => (
                <div key={idx} className="faq-item">
                  <div className="faq-question">
                    <span>{faq.q}</span>
                    <i className="fa-solid fa-chevron-down faq-icon"></i>
                  </div>
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
