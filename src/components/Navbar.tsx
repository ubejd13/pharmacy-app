import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button, Drawer } from 'antd'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiPhone } from 'react-icons/fi'
import { GiMedicines } from 'react-icons/gi'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Top bar */}
      <div style={{
        background: 'var(--primary-dark)',
        color: 'white',
        padding: '8px 24px',
        fontSize: '13px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span>Free shipping on orders over $50 | Use code: HEALTH15 for 15% off</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <FiPhone size={13} />
          1-800-PHARMA-1
        </span>
      </div>

      {/* Main navbar */}
      <motion.header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: scrolled ? 'rgba(255,255,255,0.97)' : 'white',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          boxShadow: scrolled ? 'var(--shadow-md)' : '0 1px 0 var(--border)',
          transition: 'var(--transition)',
        }}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 72,
        }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 40, height: 40,
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
            }}>
              <GiMedicines size={22} />
            </div>
            <div>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1.3rem',
                color: 'var(--primary)',
                lineHeight: 1,
              }}>
                PharmaPlus
              </div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Premium Healthcare
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="desktop-nav">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  padding: '8px 16px',
                  borderRadius: 8,
                  fontWeight: 500,
                  fontSize: '15px',
                  color: pathname === link.path ? 'var(--primary)' : 'var(--text-secondary)',
                  background: pathname === link.path ? 'var(--bg-accent)' : 'transparent',
                  transition: 'var(--transition)',
                }}
                onMouseEnter={e => {
                  if (pathname !== link.path) (e.target as HTMLElement).style.color = 'var(--primary)'
                }}
                onMouseLeave={e => {
                  if (pathname !== link.path) (e.target as HTMLElement).style.color = 'var(--text-secondary)'
                }}
              >
                {link.label}
              </Link>
            ))}
            <Button
              type="primary"
              size="middle"
              style={{
                marginLeft: 8,
                background: 'var(--primary)',
                borderColor: 'var(--primary)',
                borderRadius: 8,
                fontWeight: 600,
                height: 40,
                padding: '0 20px',
              }}
            >
              Book Consultation
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setDrawerOpen(true)}
            style={{
              background: 'none',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '8px 12px',
              cursor: 'pointer',
              display: 'none',
              color: 'var(--text-primary)',
            }}
          >
            <FiMenu size={20} />
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        placement="right"
        width={280}
        closeIcon={<FiX />}
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <GiMedicines size={20} color="var(--primary)" />
            <span style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>PharmaPlus</span>
          </div>
        }
      >
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setDrawerOpen(false)}
              style={{
                padding: '14px 16px',
                borderRadius: 8,
                fontWeight: 500,
                fontSize: '16px',
                color: pathname === link.path ? 'var(--primary)' : 'var(--text-primary)',
                background: pathname === link.path ? 'var(--bg-accent)' : 'transparent',
                display: 'block',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Button
            type="primary"
            block
            size="large"
            style={{
              marginTop: 16,
              background: 'var(--primary)',
              borderColor: 'var(--primary)',
              height: 48,
              fontWeight: 600,
            }}
          >
            Book Consultation
          </Button>
        </nav>
      </Drawer>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
