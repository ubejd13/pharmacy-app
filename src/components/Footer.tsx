import { Link } from 'react-router-dom'
import { Row, Col } from 'antd'
import { FiPhone, FiMail, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi'
import { GiMedicines } from 'react-icons/gi'

const footerLinks = {
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Team', path: '/about' },
    { label: 'Careers', path: '#' },
    { label: 'Press', path: '#' },
    { label: 'Partners', path: '#' },
  ],
  Products: [
    { label: 'Vitamins', path: '/products' },
    { label: 'Supplements', path: '/products' },
    { label: 'Personal Care', path: '/products' },
    { label: 'Baby Care', path: '/products' },
    { label: 'Medical Equipment', path: '/products' },
  ],
  Support: [
    { label: 'Contact Us', path: '/contact' },
    { label: 'FAQs', path: '/contact' },
    { label: 'Shipping Policy', path: '#' },
    { label: 'Return Policy', path: '#' },
    { label: 'Privacy Policy', path: '#' },
  ],
}

export default function Footer() {
  return (
    <footer>
      {/* Newsletter banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 50%, var(--accent) 100%)',
        padding: '48px 24px',
        textAlign: 'center',
        color: 'white',
      }}>
        <div className="container">
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', color: 'white', marginBottom: 8 }}>
            Stay Informed About Your Health
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 24, fontSize: '16px' }}>
            Get expert health tips, exclusive offers, and new product alerts delivered to your inbox.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <input
              type="email"
              placeholder="Enter your email address"
              style={{
                padding: '12px 20px',
                borderRadius: 8,
                border: 'none',
                outline: 'none',
                fontSize: '15px',
                width: '100%',
                maxWidth: 360,
                fontFamily: 'var(--font-body)',
              }}
            />
            <button style={{
              background: 'var(--gold)',
              color: 'white',
              border: 'none',
              padding: '12px 28px',
              borderRadius: 8,
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              whiteSpace: 'nowrap',
            }}>
              Subscribe Now
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div style={{ background: '#0d1f16', color: 'white', padding: '64px 24px 32px' }}>
        <div className="container">
          <Row gutter={[40, 40]}>
            {/* Brand col */}
            <Col xs={24} sm={24} md={7}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{
                  width: 44, height: 44,
                  background: 'linear-gradient(135deg, var(--primary-light) 0%, var(--accent-light) 100%)',
                  borderRadius: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <GiMedicines size={24} color="white" />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', color: 'white', fontWeight: 700 }}>
                    PharmaPlus
                  </div>
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Premium Healthcare
                  </div>
                </div>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', lineHeight: 1.7, marginBottom: 24 }}>
                Your trusted partner in health and wellness since 2001. Providing premium pharmaceutical products and expert guidance to help you live your healthiest life.
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                {[FiFacebook, FiTwitter, FiInstagram, FiLinkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    style={{
                      width: 36, height: 36,
                      background: 'rgba(255,255,255,0.08)',
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'rgba(255,255,255,0.7)',
                      transition: 'var(--transition)',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--primary)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </Col>

            {/* Links */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <Col xs={12} sm={8} md={4} key={category}>
                <h4 style={{
                  color: 'white',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1rem',
                  marginBottom: 20,
                  fontWeight: 600,
                }}>
                  {category}
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {links.map(link => (
                    <li key={link.label}>
                      <Link
                        to={link.path}
                        style={{
                          color: 'rgba(255,255,255,0.55)',
                          fontSize: '14px',
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary-light)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Col>
            ))}

            {/* Contact */}
            <Col xs={24} sm={24} md={5}>
              <h4 style={{
                color: 'white',
                fontFamily: 'var(--font-heading)',
                fontSize: '1rem',
                marginBottom: 20,
                fontWeight: 600,
              }}>
                Contact
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { icon: FiPhone, text: '1-800-PHARMA-1' },
                  { icon: FiMail, text: 'care@pharmaplus.com' },
                  { icon: FiMapPin, text: '1240 Health Ave, New York, NY 10001' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <Icon size={16} color="var(--primary-light)" style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px', lineHeight: 1.5 }}>{text}</span>
                  </div>
                ))}
              </div>
            </Col>
          </Row>

          {/* Bottom bar */}
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            marginTop: 48,
            paddingTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>
              © 2024 PharmaPlus. All rights reserved.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>
              Terms of Service · Privacy Policy · Cookie Policy
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
