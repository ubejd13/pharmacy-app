import { Modal, Rate, Tag, Button, Divider } from 'antd'
import { FiShoppingCart, FiPackage, FiDroplet, FiAlertCircle } from 'react-icons/fi'
import { Product } from '../types'

interface ProductModalProps {
  product: Product | null
  open: boolean
  onClose: () => void
}

export default function ProductModal({ product, open, onClose }: ProductModalProps) {
  if (!product) return null

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={800}
      centered
      styles={{
        body: { padding: 0 },
        content: { borderRadius: 16, overflow: 'hidden' },
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {/* Image */}
        <div style={{
          width: '45%',
          minWidth: 280,
          background: '#f8fafb',
          position: 'relative',
          overflow: 'hidden',
          minHeight: 400,
        }}>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              minHeight: 400,
            }}
          />
          {discount > 0 && (
            <div style={{
              position: 'absolute',
              top: 16,
              left: 16,
              background: '#e74c3c',
              color: 'white',
              padding: '6px 12px',
              borderRadius: 100,
              fontSize: '13px',
              fontWeight: 700,
            }}>
              -{discount}% OFF
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{
          flex: 1,
          minWidth: 280,
          padding: '32px 28px',
          overflowY: 'auto',
          maxHeight: 520,
        }}>
          <Tag
            style={{
              background: 'var(--bg-accent)',
              color: 'var(--primary)',
              border: 'none',
              borderRadius: 100,
              fontWeight: 600,
              marginBottom: 12,
            }}
          >
            {product.category}
          </Tag>

          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.5rem',
            color: 'var(--text-primary)',
            marginBottom: 12,
            lineHeight: 1.3,
          }}>
            {product.name}
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <Rate disabled value={product.rating} allowHalf style={{ fontSize: 14 }} />
            <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          <div style={{ marginBottom: 20 }}>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '2rem',
              fontWeight: 700,
              color: 'var(--primary)',
            }}>
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span style={{
                fontSize: '16px',
                color: 'var(--text-muted)',
                textDecoration: 'line-through',
                marginLeft: 10,
              }}>
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p style={{
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            marginBottom: 20,
            fontSize: '15px',
          }}>
            {product.details}
          </p>

          <Divider style={{ margin: '16px 0' }} />

          {product.ingredients && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <FiDroplet size={16} color="var(--primary)" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)', marginBottom: 4 }}>
                    Key Ingredients
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    {product.ingredients}
                  </div>
                </div>
              </div>
            </div>
          )}

          {product.dosage && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <FiPackage size={16} color="var(--primary)" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)', marginBottom: 4 }}>
                    Suggested Use
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{product.dosage}</div>
                </div>
              </div>
            </div>
          )}

          <div style={{
            background: '#fff8e1',
            borderRadius: 8,
            padding: '12px 14px',
            marginBottom: 20,
            display: 'flex',
            gap: 8,
            alignItems: 'flex-start',
          }}>
            <FiAlertCircle size={15} color="#f39c12" style={{ marginTop: 1, flexShrink: 0 }} />
            <p style={{ fontSize: '12px', color: '#856404', lineHeight: 1.5, margin: 0 }}>
              These statements have not been evaluated by the FDA. This product is not intended to diagnose, treat, cure, or prevent any disease. Consult your healthcare provider before use.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <Button
              type="primary"
              size="large"
              icon={<FiShoppingCart />}
              disabled={!product.inStock}
              style={{
                flex: 1,
                background: 'var(--primary)',
                borderColor: 'var(--primary)',
                height: 48,
                fontWeight: 600,
                fontSize: '15px',
                borderRadius: 10,
              }}
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>
            <Button
              size="large"
              style={{
                height: 48,
                borderRadius: 10,
                fontWeight: 600,
                borderColor: 'var(--primary)',
                color: 'var(--primary)',
              }}
            >
              Wishlist
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
