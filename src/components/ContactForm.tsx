import { useState } from 'react'
import { Form, Input, Select, Button, message } from 'antd'
import { motion } from 'framer-motion'
import { FiSend } from 'react-icons/fi'

const { TextArea } = Input
const { Option } = Select

export default function ContactForm() {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [messageApi, contextHolder] = message.useMessage()

  const handleSubmit = async (values: Record<string, string>) => {
    setLoading(true)
    console.log('Form values:', values)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    messageApi.success('Thank you! We\'ll be in touch within 24 hours.')
    form.resetFields()
  }

  const inputStyle = {
    height: 48,
    borderRadius: 8,
    fontSize: '15px',
    border: '1.5px solid var(--border)',
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {contextHolder}
      <div style={{
        background: 'white',
        borderRadius: 'var(--radius-lg)',
        padding: '36px',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--border)',
      }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.5rem',
          color: 'var(--text-primary)',
          marginBottom: 6,
        }}>
          Send Us a Message
        </h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: 28, fontSize: '15px' }}>
          Our healthcare team typically responds within 2 hours during business hours.
        </p>

        <Form form={form} layout="vertical" onFinish={handleSubmit} requiredMark={false}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
            <Form.Item
              name="firstName"
              label={<span style={{ fontWeight: 600, fontSize: '14px' }}>First Name</span>}
              rules={[{ required: true, message: 'Please enter your first name' }]}
            >
              <Input placeholder="Jane" style={inputStyle} />
            </Form.Item>
            <Form.Item
              name="lastName"
              label={<span style={{ fontWeight: 600, fontSize: '14px' }}>Last Name</span>}
              rules={[{ required: true, message: 'Please enter your last name' }]}
            >
              <Input placeholder="Smith" style={inputStyle} />
            </Form.Item>
          </div>

          <Form.Item
            name="email"
            label={<span style={{ fontWeight: 600, fontSize: '14px' }}>Email Address</span>}
            rules={[
              { required: true, message: 'Please enter your email' },
              { type: 'email', message: 'Please enter a valid email' },
            ]}
          >
            <Input placeholder="jane@example.com" style={inputStyle} />
          </Form.Item>

          <Form.Item
            name="phone"
            label={<span style={{ fontWeight: 600, fontSize: '14px' }}>Phone Number (optional)</span>}
          >
            <Input placeholder="+1 (555) 000-0000" style={inputStyle} />
          </Form.Item>

          <Form.Item
            name="topic"
            label={<span style={{ fontWeight: 600, fontSize: '14px' }}>Topic</span>}
            rules={[{ required: true, message: 'Please select a topic' }]}
          >
            <Select
              placeholder="Select a topic"
              style={{ height: 48, fontSize: '15px' }}
            >
              <Option value="general">General Inquiry</Option>
              <Option value="order">Order & Shipping</Option>
              <Option value="prescription">Prescription Services</Option>
              <Option value="consultation">Health Consultation</Option>
              <Option value="returns">Returns & Refunds</Option>
              <Option value="bulk">Wholesale & Bulk Orders</Option>
              <Option value="other">Other</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="message"
            label={<span style={{ fontWeight: 600, fontSize: '14px' }}>Message</span>}
            rules={[
              { required: true, message: 'Please enter your message' },
              { min: 20, message: 'Message must be at least 20 characters' },
            ]}
          >
            <TextArea
              rows={5}
              placeholder="Tell us how we can help you..."
              style={{ borderRadius: 8, fontSize: '15px', resize: 'none' }}
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            block
            size="large"
            icon={<FiSend />}
            style={{
              height: 52,
              background: 'var(--primary)',
              borderColor: 'var(--primary)',
              borderRadius: 10,
              fontSize: '16px',
              fontWeight: 700,
              fontFamily: 'var(--font-body)',
            }}
          >
            {loading ? 'Sending...' : 'Send Message'}
          </Button>
        </Form>
      </div>
    </motion.div>
  )
}
