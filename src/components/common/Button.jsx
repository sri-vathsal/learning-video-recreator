export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) {
  const variants = {
    primary:
      'bg-zinc-900 text-white hover:bg-zinc-800 disabled:bg-zinc-400',
    secondary:
      'bg-white text-zinc-900 border border-zinc-200 hover:bg-zinc-50 disabled:text-zinc-400',
    ghost: 'bg-transparent text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900',
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
