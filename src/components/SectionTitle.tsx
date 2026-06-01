import { motion } from 'framer-motion'

interface SectionTitleProps {
  badge?: string
  title: string
  highlight?: string
  subtitle?: string
  centered?: boolean
  light?: boolean
}

export default function SectionTitle({ badge, title, highlight, subtitle, centered = true, light = false }: SectionTitleProps) {
  const titleParts = highlight ? title.split(highlight) : [title]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{ textAlign: centered ? 'center' : 'left', marginBottom: 48 }}
    >
      {badge && (
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          background: light ? 'rgba(255,255,255,0.15)' : 'var(--bg-accent)',
          border: `1px solid ${light ? 'rgba(255,255,255,0.2)' : 'var(--primary-light)'}`,
          color: light ? 'rgba(255,255,255,0.9)' : 'var(--primary)',
          padding: '6px 16px',
          borderRadius: 100,
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          marginBottom: 16,
        }}>
          {badge}
        </div>
      )}
      <h2 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
        color: light ? 'white' : 'var(--text-primary)',
        marginBottom: subtitle ? 16 : 0,
        lineHeight: 1.2,
        fontWeight: 700,
      }}>
        {titleParts[0]}
        {highlight && (
          <span style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: light ? 'inherit' : 'transparent',
            backgroundClip: 'text',
            color: light ? 'var(--primary-light)' : 'transparent',
          }}>
            {highlight}
          </span>
        )}
        {titleParts[1]}
      </h2>
      {subtitle && (
        <p style={{
          fontSize: '1.05rem',
          color: light ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)',
          maxWidth: centered ? 560 : 'none',
          margin: centered ? '0 auto' : 0,
          lineHeight: 1.7,
        }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
