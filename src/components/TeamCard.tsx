import { motion } from 'framer-motion'
import { FiLinkedin, FiTwitter } from 'react-icons/fi'
import { TeamMember } from '../types'

interface TeamCardProps {
  member: TeamMember
  index?: number
}

export default function TeamCard({ member, index = 0 }: TeamCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      style={{
        background: 'white',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-md)',
        border: '1px solid var(--border)',
        textAlign: 'center',
      }}
    >
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img
          src={member.image}
          alt={member.name}
          style={{
            width: '100%',
            height: 280,
            objectFit: 'cover',
            objectPosition: 'top',
            transition: 'transform 0.5s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        />
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)',
        }} />
      </div>

      <div style={{ padding: '20px 20px 24px' }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.15rem',
          color: 'var(--text-primary)',
          marginBottom: 4,
        }}>
          {member.name}
        </h3>
        <div style={{
          color: 'var(--primary)',
          fontWeight: 600,
          fontSize: '14px',
          marginBottom: 6,
        }}>
          {member.role}
        </div>
        <div style={{
          display: 'inline-block',
          background: 'var(--bg-accent)',
          color: 'var(--primary-dark)',
          fontSize: '11px',
          fontWeight: 600,
          padding: '3px 10px',
          borderRadius: 100,
          marginBottom: 12,
        }}>
          {member.credentials}
        </div>
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '13px',
          lineHeight: 1.6,
          marginBottom: 16,
        }}>
          {member.bio}
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          {member.social.linkedin && (
            <a
              href={member.social.linkedin}
              style={{
                width: 34,
                height: 34,
                background: 'var(--bg-accent)',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)',
                transition: 'var(--transition)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--primary)'
                e.currentTarget.style.color = 'white'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--bg-accent)'
                e.currentTarget.style.color = 'var(--primary)'
              }}
            >
              <FiLinkedin size={15} />
            </a>
          )}
          {member.social.twitter && (
            <a
              href={member.social.twitter}
              style={{
                width: 34,
                height: 34,
                background: 'var(--bg-accent)',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)',
                transition: 'var(--transition)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--primary)'
                e.currentTarget.style.color = 'white'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--bg-accent)'
                e.currentTarget.style.color = 'var(--primary)'
              }}
            >
              <FiTwitter size={15} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
