import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Row, Col } from 'antd'
import { motion } from 'framer-motion'
import {
  FiArrowRight,
  FiShield,
  FiAward,
  FiTruck,
  FiHeadphones,
  FiCheck,
} from 'react-icons/fi'
import { GiMedicines, GiHeartPlus } from 'react-icons/gi'
import { BsStarFill } from 'react-icons/bs'
import { products } from '../data/products'
import { testimonials } from '../data/testimonials'
import SectionTitle from '../components/SectionTitle'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import TestimonialCard from '../components/TestimonialCard'
import { Product } from '../types'

const stats = [
  { value: '500K+', label: 'Happy Customers' },
  { value: '2,000+', label: 'Products Available' },
  { value: '23+', label: 'Years of Excellence' },
  { value: '98%', label: 'Satisfaction Rate' },
]

const whyUs = [
  {
    icon: FiShield,
    title: 'Clinically Verified',
    desc: 'Every product is tested and verified by our team of licensed pharmacists and medical professionals.',
  },
  {
    icon: FiAward,
    title: 'GMP Certified',
    desc: 'All our products are manufactured in FDA-registered, GMP-certified facilities for maximum quality assurance.',
  },
  {
    icon: FiTruck,
    title: 'Fast & Free Shipping',
    desc: 'Free shipping on orders over $50. Expedited 1-2 day delivery available for urgent health needs.',
  },
  {
    icon: FiHeadphones,
    title: '24/7 Expert Support',
    desc: 'Our licensed pharmacists are available around the clock to answer your health and medication questions.',
  },
]

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const featuredProducts = products.slice(0, 4)

  return (
    <>
      {/* Hero Section */}
      <section
        style={{
          background: 'linear-gradient(135deg, #f0faf5 0%, #e8f4fd 50%, #f0faf5 100%)',
          padding: '80px 0 100px',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Background decoration */}
        <div style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 500,
          height: 500,
          background: 'radial-gradient(circle, rgba(26,107,74,0.06) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute',
          bottom: -80,
          left: -80,
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(30,124,191,0.06) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />

        <div className="container">
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} md={12}>
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'var(--bg-accent)',
                  border: '1px solid rgba(26,107,74,0.2)',
                  color: 'var(--primary)',
                  padding: '8px 16px',
                  borderRadius: 100,
                  fontSize: '13px',
                  fontWeight: 600,
                  marginBottom: 24,
                  letterSpacing: '0.03em',
                }}>
                  <BsStarFill size={12} color="#f59e0b" />
                  Trusted by 500,000+ Customers Nationwide
                </div>

                <h1 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  lineHeight: 1.15,
                  marginBottom: 24,
                }}>
                  Your Health Deserves{' '}
                  <span style={{
                    background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                    Premium Care
                  </span>
                </h1>

                <p style={{
                  fontSize: '1.1rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.75,
                  marginBottom: 36,
                  maxWidth: 480,
                }}>
                  Discover our curated collection of pharmaceutical-grade vitamins, supplements, and healthcare products — backed by science, verified by experts, delivered to your door.
                </p>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}>
                  <Link to="/products">
                    <Button
                      type="primary"
                      size="large"
                      style={{
                        height: 54,
                        padding: '0 28px',
                        background: 'var(--primary)',
                        borderColor: 'var(--primary)',
                        borderRadius: 10,
                        fontSize: '16px',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      Shop Products <FiArrowRight />
                    </Button>
                  </Link>
                  <Link to="/about">
                    <Button
                      size="large"
                      style={{
                        height: 54,
                        padding: '0 28px',
                        borderRadius: 10,
                        fontSize: '16px',
                        fontWeight: 600,
                        borderColor: 'var(--border)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Learn Our Story
                    </Button>
                  </Link>
                </div>

                {/* Trust badges */}
                <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                  {['FDA Registered', 'GMP Certified', '3rd Party Tested'].map(badge => (
                    <div key={badge} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <FiCheck size={14} color="var(--primary)" strokeWidth={3} />
                      <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                        {badge}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </Col>

            <Col xs={24} md={12}>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ position: 'relative' }}
              >
                <div style={{
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-xl)',
                  position: 'relative',
                }}>
                  <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&h=560&fit=crop"
                    alt="Premium healthcare products"
                    style={{ width: '100%', height: 480, objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.15))',
                  }} />
                </div>

                {/* Floating card */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    bottom: 24,
                    left: -24,
                    background: 'white',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px 20px',
                    boxShadow: 'var(--shadow-xl)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{
                    width: 44,
                    height: 44,
                    background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <GiHeartPlus size={22} color="white" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '15px' }}>Expert Guidance</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Licensed pharmacists on call</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  style={{
                    position: 'absolute',
                    top: 24,
                    right: -20,
                    background: 'white',
                    borderRadius: 'var(--radius-md)',
                    padding: '14px 18px',
                    boxShadow: 'var(--shadow-xl)',
                    border: '1px solid var(--border)',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>
                    4.9★
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    50,000+ Reviews
                  </div>
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Stats Banner */}
      <section style={{ background: 'var(--primary)', padding: '40px 0' }}>
        <div className="container">
          <Row gutter={[24, 24]}>
            {stats.map((stat, i) => (
              <Col xs={12} sm={6} key={stat.label}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{ textAlign: 'center' }}
                >
                  <div style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
                    fontWeight: 700,
                    color: 'white',
                    lineHeight: 1,
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    color: 'rgba(255,255,255,0.75)',
                    fontSize: '14px',
                    marginTop: 6,
                    fontWeight: 500,
                  }}>
                    {stat.label}
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <SectionTitle
            badge="Why PharmaPlus"
            title="Healthcare You Can "
            highlight="Trust"
            subtitle="From pharmaceutical-grade products to expert pharmacist consultations, we put your health first in everything we do."
          />
          <Row gutter={[24, 24]}>
            {whyUs.map((item, i) => (
              <Col xs={24} sm={12} md={6} key={item.title}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  style={{
                    background: 'white',
                    borderRadius: 'var(--radius-md)',
                    padding: '28px 24px',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid var(--border)',
                    height: '100%',
                  }}
                >
                  <div style={{
                    width: 52,
                    height: 52,
                    background: 'linear-gradient(135deg, var(--bg-accent) 0%, #e0f2fe 100%)',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 18,
                  }}>
                    <item.icon size={22} color="var(--primary)" />
                  </div>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.1rem',
                    color: 'var(--text-primary)',
                    marginBottom: 10,
                  }}>
                    {item.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.65 }}>
                    {item.desc}
                  </p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <SectionTitle
            badge="Featured Products"
            title="Our Most Loved "
            highlight="Bestsellers"
            subtitle="Handpicked by our pharmacists for quality, efficacy, and value."
          />
          <Row gutter={[24, 24]}>
            {featuredProducts.map(product => (
              <Col xs={24} sm={12} md={6} key={product.id}>
                <ProductCard product={product} onView={p => setSelectedProduct(p)} />
              </Col>
            ))}
          </Row>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/products">
              <Button
                type="primary"
                size="large"
                style={{
                  height: 50,
                  padding: '0 32px',
                  background: 'var(--primary)',
                  borderColor: 'var(--primary)',
                  borderRadius: 10,
                  fontSize: '15px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                View All Products <FiArrowRight />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, var(--accent) 100%)', padding: '60px 0' }}>
        <div className="container">
          <Row gutter={[40, 40]} align="middle">
            <Col xs={24} md={14}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                  color: 'white',
                  marginBottom: 16,
                  lineHeight: 1.2,
                }}>
                  Free Pharmacist Consultation — No Appointment Needed
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: 28 }}>
                  Have questions about your medications, supplements, or health concerns? Our licensed pharmacists are here to help you make informed decisions.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Button
                    size="large"
                    style={{
                      height: 52,
                      padding: '0 28px',
                      background: 'white',
                      borderColor: 'white',
                      color: 'var(--primary)',
                      borderRadius: 10,
                      fontSize: '16px',
                      fontWeight: 700,
                    }}
                  >
                    Start Live Chat
                  </Button>
                  <Link to="/contact">
                    <Button
                      size="large"
                      ghost
                      style={{
                        height: 52,
                        padding: '0 28px',
                        borderColor: 'rgba(255,255,255,0.4)',
                        color: 'white',
                        borderRadius: 10,
                        fontSize: '16px',
                        fontWeight: 600,
                      }}
                    >
                      Schedule a Call
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </Col>
            <Col xs={24} md={10} style={{ textAlign: 'center' }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <GiMedicines size={180} color="rgba(255,255,255,0.15)" />
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <SectionTitle
            badge="Testimonials"
            title="What Our Customers "
            highlight="Say"
            subtitle="Join hundreds of thousands of satisfied customers who trust PharmaPlus for their health needs."
          />
          <Row gutter={[24, 24]}>
            {testimonials.slice(0, 3).map((t, i) => (
              <Col xs={24} md={8} key={t.id}>
                <TestimonialCard testimonial={t} index={i} />
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div style={{
              width: 72,
              height: 72,
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
              borderRadius: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
            }}>
              <GiHeartPlus size={36} color="white" />
            </div>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              color: 'var(--text-primary)',
              marginBottom: 16,
            }}>
              Start Your Health Journey Today
            </h2>
            <p style={{
              color: 'var(--text-muted)',
              fontSize: '1.05rem',
              maxWidth: 520,
              margin: '0 auto 36px',
              lineHeight: 1.7,
            }}>
              Join half a million health-conscious customers who rely on PharmaPlus for premium quality products and expert guidance.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/products">
                <Button
                  type="primary"
                  size="large"
                  style={{
                    height: 54,
                    padding: '0 36px',
                    background: 'var(--primary)',
                    borderColor: 'var(--primary)',
                    borderRadius: 10,
                    fontSize: '16px',
                    fontWeight: 700,
                  }}
                >
                  Shop Now — Free Shipping on $50+
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="large"
                  style={{
                    height: 54,
                    padding: '0 28px',
                    borderRadius: 10,
                    fontSize: '16px',
                    fontWeight: 600,
                    borderColor: 'var(--border)',
                  }}
                >
                  Talk to a Pharmacist
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        open={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  )
}
