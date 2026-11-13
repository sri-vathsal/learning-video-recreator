export default function Card({ children, className = '', as: Component = 'div', ...props }) {
  return (
    <Component
      className={`rounded-xl border border-zinc-200 bg-white shadow-sm ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
