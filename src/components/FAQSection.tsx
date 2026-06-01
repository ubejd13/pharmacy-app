import { Collapse } from 'antd'
import { motion } from 'framer-motion'
import { FiPlus, FiMinus } from 'react-icons/fi'
import { faqs } from '../data/faq'

export default function FAQSection() {
  const items = faqs.map(faq => ({
    key: String(faq.id),
    label: (
      <div style={{
        fontWeight: 600,
        fontSize: '15px',
        color: 'var(--text-primary)',
        padding: '4px 0',
        fontFamily: 'var(--font-body)',
      }}>
        {faq.question}
      </div>
    ),
    children: (
      <p style={{
        color: 'var(--text-secondary)',
        lineHeight: 1.75,
        fontSize: '15px',
        paddingBottom: 8,
      }}>
        {faq.answer}
      </p>
    ),
    extra: (
      <div style={{
        background: 'var(--bg-accent)',
        color: 'var(--primary)',
        fontSize: '10px',
        fontWeight: 700,
        padding: '2px 8px',
        borderRadius: 100,
        letterSpacing: '0.05em',
        textTransform: 'uppercase' as const,
      }}>
        {faq.category}
      </div>
    ),
  }))

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <Collapse
        items={items}
        accordion
        expandIcon={({ isActive }) =>
          isActive ? (
            <FiMinus size={16} color="var(--primary)" />
          ) : (
            <FiPlus size={16} color="var(--primary)" />
          )
        }
        expandIconPosition="end"
        style={{
          background: 'white',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
        }}
      />
    </motion.div>
  )
}
