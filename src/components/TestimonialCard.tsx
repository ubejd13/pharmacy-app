import { Rate } from 'antd'
import { motion } from 'framer-motion'
import { FiMapPin } from 'react-icons/fi'
import { Testimonial } from '../types'

interface TestimonialCardProps {
  testimonial: Testimonial
  index?: number
}

export default function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{
        background: 'white',
        borderRadius: 'var(--radius-md)',
        padding: '28px',
        boxShadow: 'var(--shadow-md)',
        border: '1px solid var(--border)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        position: 'relative',
      }}
    >
      {/* Quote mark */}
      <div style={{
        position: 'absolute',
        top: 20,
        right: 24,
        fontFamily: 'Georgia, serif',
        fontSize: '5rem',
        color: 'var(--bg-accent)',
        lineHeight: 1,
        fontWeight: 900,
        userSelect: 'none',
      }}>
        "
      </div>

      <Rate disabled value={testimonial.rating} style={{ fontSize: 14 }} />

      <p style={{
        color: 'var(--text-secondary)',
        lineHeight: 1.75,
        fontSize: '15px',
        fontStyle: 'italic',
        flex: 1,
      }}>
        "{testimonial.content}"
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid var(--border)',
          }}
        />
        <div>
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '15px' }}>
            {testimonial.name}
          </div>
          <div style={{ fontSize: '13px', color: 'var(--primary)', fontWeight: 500 }}>
            {testimonial.role}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '12px', color: 'var(--text-muted)' }}>
            <FiMapPin size={11} />
            {testimonial.location}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
