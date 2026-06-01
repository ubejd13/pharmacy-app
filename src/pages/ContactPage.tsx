import { Row, Col } from 'antd'
import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi'
import ContactForm from '../components/ContactForm'
import FAQSection from '../components/FAQSection'
import SectionTitle from '../components/SectionTitle'

const contactCards = [
  {
    icon: FiPhone,
    title: 'Phone',
    lines: ['1-800-PHARMA-1', '(1-800-742-7621)'],
    sub: 'Mon–Fri 8AM–8PM, Sat 9AM–5PM',
    color: '#1a6b4a',
  },
  {
    icon: FiMail,
    title: 'Email',
    lines: ['care@pharmaplus.com', 'rx@pharmaplus.com'],
    sub: 'We respond within 2 business hours',
    color: '#1e7cbf',
  },
  {
    icon: FiMapPin,
    title: 'Address',
    lines: ['1240 Health Avenue', 'New York, NY 10001'],
    sub: 'Walk-ins welcome during business hours',
    color: '#7c3aed',
  },
  {
    icon: FiClock,
    title: 'Working Hours',
    lines: ['Mon–Fri: 8:00 AM – 8:00 PM', 'Sat: 9:00 AM – 5:00 PM'],
    sub: 'Closed Sundays & Federal Holidays',
    color: '#c9a227',
  },
]

const workingHours = [
  { day: 'Monday', hours: '8:00 AM – 8:00 PM', open: true },
  { day: 'Tuesday', hours: '8:00 AM – 8:00 PM', open: true },
  { day: 'Wednesday', hours: '8:00 AM – 8:00 PM', open: true },
  { day: 'Thursday', hours: '8:00 AM – 8:00 PM', open: true },
  { day: 'Friday', hours: '8:00 AM – 8:00 PM', open: true },
  { day: 'Saturday', hours: '9:00 AM – 5:00 PM', open: true },
  { day: 'Sunday', hours: 'Closed', open: false },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, var(--accent) 100%)',
        padding: '80px 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: -80,
          left: -80,
          width: 350,
          height: 350,
          background: 'rgba(255,255,255,0.04)',
          borderRadius: '50%',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div style={{
              display: 'inline-block',
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'white',
              padding: '6px 16px',
              borderRadius: 100,
              fontSize: '13px',
              fontWeight: 600,
              marginBottom: 16,
              letterSpacing: '0.05em',
            }}>
              GET IN TOUCH
            </div>
            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              color: 'white',
              marginBottom: 16,
              lineHeight: 1.2,
            }}>
              We're Here to Help
            </h1>
            <p style={{
              color: 'rgba(255,255,255,0.8)',
              fontSize: '1.05rem',
              maxWidth: 520,
              margin: '0 auto',
              lineHeight: 1.7,
            }}>
              Have a question about your health, an order, or our products? Our expert team is ready to assist you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact cards */}
      <section style={{ padding: '64px 0 0' }}>
        <div className="container">
          <Row gutter={[20, 20]}>
            {contactCards.map((card, i) => (
              <Col xs={24} sm={12} md={6} key={card.title}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  style={{
                    background: 'white',
                    borderRadius: 'var(--radius-md)',
                    padding: '28px 24px',
                    boxShadow: 'var(--shadow-md)',
                    border: '1px solid var(--border)',
                    textAlign: 'center',
                    height: '100%',
                  }}
                >
                  <div style={{
                    width: 56,
                    height: 56,
                    background: `${card.color}15`,
                    borderRadius: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                  }}>
                    <card.icon size={24} color={card.color} />
                  </div>
                  <h4 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.1rem',
                    color: 'var(--text-primary)',
                    marginBottom: 10,
                  }}>
                    {card.title}
                  </h4>
                  {card.lines.map(line => (
                    <p key={line} style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '15px', marginBottom: 2 }}>
                      {line}
                    </p>
                  ))}
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.5 }}>
                    {card.sub}
                  </p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section">
        <div className="container">
          <Row gutter={[40, 40]}>
            <Col xs={24} md={12}>
              <ContactForm />
            </Col>

            <Col xs={24} md={12}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                {/* Working hours */}
                <div style={{
                  background: 'white',
                  borderRadius: 'var(--radius-lg)',
                  padding: '28px',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--border)',
                  marginBottom: 24,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                    <div style={{
                      width: 40, height: 40,
                      background: 'var(--bg-accent)',
                      borderRadius: 10,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <FiClock size={18} color="var(--primary)" />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                      Business Hours
                    </h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {workingHours.map(item => {
                      const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
                      const isToday = today === item.day
                      return (
                        <div
                          key={item.day}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '10px 14px',
                            borderRadius: 8,
                            background: isToday ? 'var(--bg-accent)' : 'transparent',
                            border: isToday ? '1px solid rgba(26,107,74,0.2)' : '1px solid transparent',
                          }}
                        >
                          <span style={{
                            fontWeight: isToday ? 700 : 500,
                            color: isToday ? 'var(--primary)' : 'var(--text-primary)',
                            fontSize: '14px',
                          }}>
                            {item.day} {isToday && '(Today)'}
                          </span>
                          <span style={{
                            fontSize: '14px',
                            fontWeight: 600,
                            color: item.open ? (isToday ? 'var(--primary)' : 'var(--text-secondary)') : '#ef4444',
                          }}>
                            {item.hours}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Map */}
                <div style={{
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--border)',
                }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215151800785!2d-74.00601648459478!3d40.71277787933012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a47df06b185%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2010001!5e0!3m2!1sen!2sus!4v1620001234567!5m2!1sen!2sus"
                    width="100%"
                    height="240"
                    style={{ border: 0, display: 'block' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="PharmaPlus Location"
                  />
                </div>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <SectionTitle
            badge="FAQ"
            title="Frequently Asked "
            highlight="Questions"
            subtitle="Quick answers to the questions we hear most often from our customers."
          />
          <Row justify="center">
            <Col xs={24} md={20} lg={16}>
              <FAQSection />
            </Col>
          </Row>
        </div>
      </section>
    </>
  )
}
