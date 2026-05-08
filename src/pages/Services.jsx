import React from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../hooks/useReveal';
import Counter from '../components/Counter';

const Services = () => {
  useReveal();

  const services = [
    { id: 'seo-optimization', icon: 'fa-brands fa-google', title: 'SEO Optimization', desc: 'Dominating search engine results to drive organic, high-intent traffic to your site.', features: ['Comprehensive Keyword Research', 'Technical SEO & Core Web Vitals', 'Backlink Building Strategies', 'Local SEO & Google Maps'] },
    { id: 'social-media-marketing', icon: 'fa-solid fa-bullhorn', title: 'Social Media Marketing', desc: 'Building vibrant communities and driving engagement across all platforms.', features: ['Content Strategy & Calendars', 'Community Management', 'Influencer Partnerships', 'Paid Social Campaigns'] },
    { id: 'ppc-advertising', icon: 'fa-solid fa-mouse-pointer', title: 'PPC Advertising', desc: 'Instant visibility and measurable ROI through targeted ad campaigns.', features: ['Google Ads & Search Marketing', 'Retargeting & Remarketing', 'Conversion Rate Optimization', 'Detailed Performance Audits'] },
    { id: 'content-marketing', icon: 'fa-solid fa-pen-nib', title: 'Content Marketing', desc: 'Strategic storytelling that educates, inspires, and converts your audience.', features: ['Blog Posts & Article Writing', 'Whitepapers & E-books', 'Video Scripting & Production', 'Content Distribution Plans'] },
    { id: 'email-marketing', icon: 'fa-solid fa-envelope', title: 'Email Marketing', desc: 'Nurturing leads and driving retention through personalized automation.', features: ['Automated Drip Campaigns', 'List Segmentation & Tagging', 'Custom Newsletter Design', 'A/B Testing & Analysis'] },
    { id: 'web-design', icon: 'fa-solid fa-code', title: 'Web Design & Dev', desc: 'High-converting, mobile-first websites designed for modern user experiences.', features: ['Custom UI/UX Design', 'Responsive Web Applications', 'E-commerce Solutions', 'Speed & Performance Tuning'] }
  ];

  const caseStudies = [
    { name: "TechFlow", type: "SaaS PPC Campaign", stats: [{ label: "Leads", value: 150, prefix: "+" }, { label: "CPA", value: 30, prefix: "-" }], img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { name: "UrbanMarket", type: "Local Search Strategy", stats: [{ label: "Ranking", value: 3, prefix: "Top " }, { label: "Visits", value: 200, prefix: "+" }], img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { name: "GreenSpace", type: "Marketing Advertiser", stats: [{ label: "ROAS", value: 4.5, prefix: "" }, { label: "Sales", value: 50, prefix: "$" }], img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
  ];

  return (
    <main>
      <section id="services" className="services reveal fade-in-up bg-soft-2" style={{padding: '120px 0'}}>
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive solutions for every stage of your growth.</p>
          
          <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', width: '100%' }}>
            {services.map((service) => (
              <div key={service.id} className="service-card" id={service.id} style={{ opacity: 1, transform: 'none' }}>
                <div className="service-icon"><i className={service.icon}></i></div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <ul className="service-features">
                  {service.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
                <Link to={`/services/${service.id}`} className="btn btn-outline" style={{ marginTop: 'auto' }}>Read More</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="case-studies bg-soft-1" style={{padding: '100px 0'}}>
        <div className="container">
          <h2 className="section-title">Success Stories</h2>
          <div className="portfolio-grid stagger-container">
            {caseStudies.map((study, idx) => (
              <div key={idx} className="project-card">
                <img src={study.img} alt={study.name} className="project-bg" />
                <div className="project-overlay">
                  <h3>{study.name}</h3>
                  <p>{study.type}</p>
                  <div className="project-stats">
                    {study.stats.map((s, i) => (
                      <span key={i} className="proj-stat">
                        {s.prefix}<Counter target={s.value} />{s.label === 'Sales' ? 'k' : ''} {s.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="team-section bg-soft-1" style={{ padding: '100px 0' }}>
        <div className="container">
          <h2 className="section-title">The Minds Behind LearnSpace</h2>
          <div className="team-grid">
            {[
              { name: "Raghu Vamshi", role: "Founder & CEO", img: "https://www.shutterstock.com/image-illustration/ceo-icon-manager-illustartion-600nw-1857126589.jpg" },
              { name: "Varalaxmi", role: "Head of Strategy & COO", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvXea5d-MNkRufdRao2cItjnxVtTn9xkP1j1yocFmPgQ&s" },
              { name: "Shridhar Kulkarni", role: "Creative Director", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRlxzr_XTrP3GHTNMhvQcfIbSfBLrq0A5XBw&s" }
            ].map((member, idx) => (
              <div key={idx} className="team-card">
                <div className="team-img"><img src={member.img} alt={member.name} /></div>
                <div className="team-info">
                  <h4>{member.name}</h4>
                  <span className="team-role">{member.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
