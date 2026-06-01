import { Row, Col } from 'antd'
import { motion } from 'framer-motion'
import { FiTarget, FiEye, FiHeart, FiShield, FiUsers, FiAward } from 'react-icons/fi'
import { team } from '../data/team'
import SectionTitle from '../components/SectionTitle'
import TeamCard from '../components/TeamCard'

const stats = [
  { value: '2001', label: 'Founded', icon: '🏛️' },
  { value: '23+', label: 'Years of Excellence', icon: '⭐' },
  { value: '500K+', label: 'Patients Served', icon: '❤️' },
  { value: '2,000+', label: 'Products Curated', icon: '💊' },
]

const values = [
  {
    icon: FiShield,
    title: 'Integrity',
    desc: 'We operate with unwavering ethical standards in every product selection, customer interaction, and business decision.',
  },
  {
    icon: FiHeart,
    title: 'Compassion',
    desc: 'We genuinely care about the health outcomes of every customer, treating each person with empathy and respect.',
  },
  {
    icon: FiUsers,
    title: 'Community',
    desc: 'We believe healthcare is a community effort, connecting patients, pharmacists, and healthcare providers for better outcomes.',
  },
  {
    icon: FiAward,
    title: 'Excellence',
    desc: 'We never settle for good enough. Every product, service, and interaction must meet our highest standards of quality.',
  },
]

const certifications = [
  { name: 'FDA Registered', detail: 'Facility #3009516284' },
  { name: 'GMP Certified', detail: 'ISO 9001:2015' },
  { name: 'NABP Accredited', detail: 'VIPPS Member' },
  { name: 'USP Verified', detail: 'Quality & Purity' },
  { name: 'NSF Certified', detail: 'Sport & General' },
  { name: 'Non-GMO Project', detail: 'Verified Partner' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section style={{ position: 'relative', height: 480, overflow: 'hidden' }}>
        <img
          src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1400&h=480&fit=crop"
          alt="About PharmaPlus"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, rgba(15, 74, 51, 0.85) 0%, rgba(15, 74, 51, 0.5) 60%, transparent 100%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div style={{
              display: 'inline-block',
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white',
              padding: '6px 16px',
              borderRadius: 100,
              fontSize: '13px',
              fontWeight: 600,
              marginBottom: 16,
              letterSpacing: '0.05em',
            }}>
              OUR STORY
            </div>
            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              color: 'white',
              maxWidth: 600,
              lineHeight: 1.2,
              marginBottom: 16,
            }}>
              Dedicated to Your Health Since 2001
            </h1>
            <p style={{
              color: 'rgba(255,255,255,0.85)',
              fontSize: '1.1rem',
              maxWidth: 520,
              lineHeight: 1.7,
            }}>
              Two decades of pharmaceutical excellence, built on trust, science, and a deep commitment to community health.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section">
        <div className="container">
          <Row gutter={[60, 48]} align="middle">
            <Col xs={24} md={12}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div style={{
                  position: 'relative',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-xl)',
                }}>
                  <img
                    src="https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600&h=500&fit=crop"
                    alt="Our pharmacy"
                    style={{ width: '100%', height: 460, objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: 24,
                    right: 24,
                    background: 'white',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px 20px',
                    boxShadow: 'var(--shadow-lg)',
                    textAlign: 'center',
                  }}>
                    <div style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '2rem',
                      fontWeight: 700,
                      color: 'var(--primary)',
                    }}>
                      23+
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>
                      Years of Excellence
                    </div>
                  </div>
                </div>
              </motion.div>
            </Col>

            <Col xs={24} md={12}>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div style={{
                  display: 'inline-block',
                  background: 'var(--bg-accent)',
                  color: 'var(--primary)',
                  padding: '6px 16px',
                  borderRadius: 100,
                  fontSize: '13px',
                  fontWeight: 600,
                  marginBottom: 20,
                  letterSpacing: '0.05em',
                }}>
                  OUR STORY
                </div>
                <h2 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
                  color: 'var(--text-primary)',
                  marginBottom: 20,
                  lineHeight: 1.2,
                }}>
                  From a Local Pharmacy to a National Healthcare Leader
                </h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '15px', marginBottom: 16 }}>
                  PharmaPlus began in 2001 as a small neighborhood pharmacy in New York City, founded by Dr. Catherine Hayes with a simple mission: to make premium healthcare products accessible to everyone while providing the personalized guidance only a licensed pharmacist can offer.
                </p>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '15px', marginBottom: 24 }}>
                  Over two decades, we've grown from a single storefront to a nationwide platform serving over 500,000 customers — but our commitment to personalized care and scientific rigor has never wavered. Every product on our platform has been personally reviewed and approved by our team of pharmacists and medical doctors.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  {stats.map(stat => (
                    <div key={stat.label} style={{
                      background: 'var(--bg-secondary)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '16px',
                      border: '1px solid var(--border)',
                    }}>
                      <div style={{ fontSize: '24px', marginBottom: 4 }}>{stat.icon}</div>
                      <div style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        color: 'var(--primary)',
                      }}>
                        {stat.value}
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 500 }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <Row gutter={[32, 32]}>
            <Col xs={24} md={12}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{
                  background: 'white',
                  borderRadius: 'var(--radius-lg)',
                  padding: '40px',
                  boxShadow: 'var(--shadow-md)',
                  height: '100%',
                }}
              >
                <div style={{
                  width: 56,
                  height: 56,
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                  borderRadius: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}>
                  <FiTarget size={26} color="white" />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.6rem',
                  color: 'var(--text-primary)',
                  marginBottom: 16,
                }}>
                  Our Mission
                </h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '15px' }}>
                  To empower individuals to take control of their health by providing access to pharmaceutical-grade products, evidence-based information, and expert pharmacist guidance — making premium healthcare accessible to every household across America.
                </p>
              </motion.div>
            </Col>
            <Col xs={24} md={12}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                style={{
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '40px',
                  boxShadow: 'var(--shadow-md)',
                  height: '100%',
                }}
              >
                <div style={{
                  width: 56,
                  height: 56,
                  background: 'rgba(255,255,255,0.2)',
                  borderRadius: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}>
                  <FiEye size={26} color="white" />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.6rem',
                  color: 'white',
                  marginBottom: 16,
                }}>
                  Our Vision
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.85)', lineHeight: 1.8, fontSize: '15px' }}>
                  To become the most trusted health partner for families nationwide — a place where science, compassion, and community come together to help people live longer, healthier, happier lives. We envision a world where quality healthcare is never a luxury.
                </p>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Core Values */}
      <section className="section">
        <div className="container">
          <SectionTitle
            badge="Our Values"
            title="The Principles That "
            highlight="Guide Us"
            subtitle="These are the core values that shape every decision we make and every product we offer."
          />
          <Row gutter={[24, 24]}>
            {values.map((v, i) => (
              <Col xs={24} sm={12} md={6} key={v.title}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    textAlign: 'center',
                    padding: '32px 20px',
                    background: 'white',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{
                    width: 60,
                    height: 60,
                    background: 'var(--bg-accent)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}>
                    <v.icon size={24} color="var(--primary)" />
                  </div>
                  <h4 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.15rem',
                    color: 'var(--text-primary)',
                    marginBottom: 12,
                  }}>
                    {v.title}
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.65 }}>{v.desc}</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <SectionTitle
            badge="Our Team"
            title="Meet the Experts Behind "
            highlight="PharmaPlus"
            subtitle="Our team of licensed pharmacists, medical doctors, and healthcare specialists ensure every product meets our uncompromising standards."
          />
          <Row gutter={[24, 24]}>
            {team.map((member, i) => (
              <Col xs={24} sm={12} md={6} key={member.id}>
                <TeamCard member={member} index={i} />
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <div className="container">
          <SectionTitle
            badge="Certifications"
            title="Credentials You Can "
            highlight="Count On"
            subtitle="Our certifications and accreditations reflect our unwavering commitment to safety, quality, and regulatory compliance."
          />
          <Row gutter={[20, 20]}>
            {certifications.map((cert, i) => (
              <Col xs={12} sm={8} md={4} key={cert.name}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  style={{
                    background: 'white',
                    borderRadius: 'var(--radius-md)',
                    padding: '24px 16px',
                    textAlign: 'center',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{
                    width: 48,
                    height: 48,
                    background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px',
                  }}>
                    <FiAward size={22} color="white" />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--text-primary)', marginBottom: 4 }}>
                    {cert.name}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{cert.detail}</div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>
    </>
  )
}
