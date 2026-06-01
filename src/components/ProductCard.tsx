import { useState } from 'react'
import { Tag, Rate } from 'antd'
import { motion } from 'framer-motion'
import { FiShoppingCart, FiEye } from 'react-icons/fi'
import { Product } from '../types'

interface ProductCardProps {
  product: Product
  onView: (product: Product) => void
}

export default function ProductCard({ product, onView }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)

  const badgeColors: Record<string, string> = {
    'Best Seller': '#e67e22',
    'Top Rated': '#8e44ad',
    'New': '#2980b9',
    'Sale': '#e74c3c',
    'Organic': '#27ae60',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        background: 'white',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        boxShadow: hovered ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        border: '1px solid var(--border)',
        transition: 'box-shadow 0.3s ease',
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Image */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          paddingTop: '72%',
          background: '#f8fafb',
        }}
        onClick={() => onView(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
            transform: hovered ? 'scale(1.06)' : 'scale(1)',
          }}
        />

        {/* Badge */}
        {product.badge && (
          <div style={{
            position: 'absolute',
            top: 12,
            left: 12,
            background: badgeColors[product.badge] || 'var(--primary)',
            color: 'white',
            padding: '4px 10px',
            borderRadius: 100,
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.05em',
          }}>
            {product.badge}
          </div>
        )}

        {/* Quick view overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(26, 107, 74, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{
            background: 'white',
            borderRadius: 100,
            padding: '10px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '14px',
            fontWeight: 600,
            color: 'var(--primary)',
            boxShadow: 'var(--shadow-md)',
          }}>
            <FiEye size={16} />
            Quick View
          </div>
        </motion.div>

        {/* Stock status */}
        {!product.inStock && (
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(255,255,255,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            fontWeight: 700,
            color: 'var(--text-muted)',
          }}>
            Out of Stock
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1, gap: 8 }}>
        <Tag
          color="green"
          style={{
            alignSelf: 'flex-start',
            fontSize: '11px',
            borderRadius: 100,
            border: 'none',
            background: 'var(--bg-accent)',
            color: 'var(--primary)',
            fontWeight: 600,
          }}
        >
          {product.category}
        </Tag>

        <h3
          onClick={() => onView(product)}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.3,
            cursor: 'pointer',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-primary)')}
        >
          {product.name}
        </h3>

        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5, flex: 1 }}>
          {product.description.substring(0, 80)}...
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Rate disabled value={product.rating} allowHalf style={{ fontSize: 12 }} />
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>({product.reviews})</span>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 4,
        }}>
          <div>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.3rem',
              fontWeight: 700,
              color: 'var(--primary)',
            }}>
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span style={{
                fontSize: '13px',
                color: 'var(--text-muted)',
                textDecoration: 'line-through',
                marginLeft: 6,
              }}>
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: 'var(--primary)',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              padding: '8px 14px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: 'var(--font-body)',
            }}
          >
            <FiShoppingCart size={14} />
            Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
