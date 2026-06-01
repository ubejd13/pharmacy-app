import { useState, useMemo } from 'react'
import { Input, Select, Row, Col, Pagination, Empty, Spin } from 'antd'
import { motion } from 'framer-motion'
import { FiSearch, FiFilter } from 'react-icons/fi'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import SectionTitle from '../components/SectionTitle'
import { Product } from '../types'

const { Option } = Select

const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Best Rated', value: 'rating' },
  { label: 'Most Reviews', value: 'reviews' },
]

const PAGE_SIZE = 8

export default function ProductsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const [page, setPage] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const filtered = useMemo(() => {
    let result = [...products]

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )
    }

    if (category !== 'All') {
      result = result.filter(p => p.category === category)
    }

    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'reviews':
        result.sort((a, b) => b.reviews - a.reviews)
        break
    }

    return result
  }, [search, category, sort])

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSearch = (val: string) => {
    setSearch(val)
    setPage(1)
  }

  const handleCategory = (val: string) => {
    setCategory(val)
    setPage(1)
  }

  return (
    <>
      {/* Hero Banner */}
      <section style={{
        background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, var(--accent) 100%)',
        padding: '64px 0 80px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: -60,
          right: -60,
          width: 300,
          height: 300,
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '50%',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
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
              OUR CATALOG
            </div>
            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              color: 'white',
              marginBottom: 16,
              lineHeight: 1.2,
            }}>
              Premium Healthcare Products
            </h1>
            <p style={{
              color: 'rgba(255,255,255,0.8)',
              fontSize: '1.05rem',
              maxWidth: 540,
              margin: '0 auto',
              lineHeight: 1.7,
            }}>
              Every product pharmacist-approved, third-party tested, and backed by science.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section style={{
        background: 'white',
        borderBottom: '1px solid var(--border)',
        padding: '24px 0',
        position: 'sticky',
        top: 72,
        zIndex: 50,
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      }}>
        <div className="container">
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={10} md={8}>
              <Input
                prefix={<FiSearch color="var(--text-muted)" />}
                placeholder="Search products..."
                value={search}
                onChange={e => handleSearch(e.target.value)}
                style={{ height: 44, borderRadius: 8, fontSize: '15px' }}
                allowClear
              />
            </Col>
            <Col xs={24} sm={7} md={6}>
              <Select
                value={category}
                onChange={handleCategory}
                style={{ width: '100%', height: 44 }}
                suffixIcon={<FiFilter size={14} color="var(--text-muted)" />}
              >
                {categories.map(c => (
                  <Option key={c} value={c}>{c}</Option>
                ))}
              </Select>
            </Col>
            <Col xs={24} sm={7} md={6}>
              <Select
                value={sort}
                onChange={v => { setSort(v); setPage(1) }}
                style={{ width: '100%', height: 44 }}
              >
                {sortOptions.map(o => (
                  <Option key={o.value} value={o.value}>{o.label}</Option>
                ))}
              </Select>
            </Col>
            <Col xs={24} md={4}>
              <div style={{
                color: 'var(--text-muted)',
                fontSize: '14px',
                fontWeight: 500,
                textAlign: 'right',
              }}>
                {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Category pills */}
      <section style={{ background: 'var(--bg-secondary)', padding: '16px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => handleCategory(cat)}
                style={{
                  padding: '8px 18px',
                  borderRadius: 100,
                  border: `1.5px solid ${category === cat ? 'var(--primary)' : 'var(--border)'}`,
                  background: category === cat ? 'var(--primary)' : 'white',
                  color: category === cat ? 'white' : 'var(--text-secondary)',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'var(--transition)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          {paginated.length === 0 ? (
            <Empty
              description={
                <div>
                  <p style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>
                    No products found
                  </p>
                  <p style={{ color: 'var(--text-muted)' }}>
                    Try adjusting your search or filter criteria
                  </p>
                </div>
              }
              style={{ padding: '80px 0' }}
            />
          ) : (
            <>
              <Row gutter={[24, 28]}>
                {paginated.map(product => (
                  <Col xs={24} sm={12} md={6} key={product.id}>
                    <ProductCard
                      product={product}
                      onView={p => setSelectedProduct(p)}
                    />
                  </Col>
                ))}
              </Row>

              {filtered.length > PAGE_SIZE && (
                <div style={{ textAlign: 'center', marginTop: 48 }}>
                  <Pagination
                    current={page}
                    total={filtered.length}
                    pageSize={PAGE_SIZE}
                    onChange={p => { setPage(p); window.scrollTo({ top: 300, behavior: 'smooth' }) }}
                    showSizeChanger={false}
                    style={{ display: 'inline-flex' }}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Trust section */}
      <section style={{ background: 'var(--bg-secondary)', padding: '48px 0' }}>
        <div className="container">
          <SectionTitle
            badge="Our Promise"
            title="Why Trust Our Products?"
            subtitle="Each product in our catalog undergoes our rigorous 5-step quality verification process."
          />
          <Row gutter={[20, 20]}>
            {[
              { step: '01', title: 'Ingredient Sourcing Review', desc: 'We verify the origin and quality of every ingredient.' },
              { step: '02', title: 'Manufacturing Audit', desc: 'GMP facility inspection and quality control verification.' },
              { step: '03', title: 'Third-Party Lab Testing', desc: 'Independent testing for purity, potency, and contaminants.' },
              { step: '04', title: 'Pharmacist Review', desc: 'Clinical review of claims, dosages, and interactions.' },
              { step: '05', title: 'Ongoing Monitoring', desc: 'Continuous post-market surveillance and customer feedback analysis.' },
            ].map((item, i) => (
              <Col xs={24} sm={12} md={24 / 5} key={item.step}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    background: 'white',
                    borderRadius: 'var(--radius-md)',
                    padding: '24px 18px',
                    textAlign: 'center',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2rem',
                    fontWeight: 800,
                    color: 'var(--bg-accent)',
                    marginBottom: 8,
                    lineHeight: 1,
                  }}>
                    {item.step}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--text-primary)', marginBottom: 8 }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    {item.desc}
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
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
