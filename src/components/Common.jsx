import { useEffect, useRef, useState } from 'react'

// Fades its children in when they scroll into view.
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`reveal ${visible ? 'visible' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export function SectionTitle({ num, title }) {
  return (
    <Reveal className="section-title">
      <span className="num mono">{num}.</span>
      <h3>{title}</h3>
      <div className="line" />
    </Reveal>
  )
}

export function Chips({ items }) {
  return (
    <div className="chips">
      {items.map((item) => (
        <span key={item} className="chip">{item}</span>
      ))}
    </div>
  )
}
