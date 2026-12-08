import clsx from 'clsx'

const variants = {
  gold: 'bg-gold text-ink',
  crimson: 'bg-crimson text-white',
  panel: 'bg-panel text-white',
}

const sizes = {
  sm: 'px-3 py-2 text-[10px]',
  md: 'px-4 py-3 text-xs',
  lg: 'px-8 py-4 text-base',
}

export default function PixelButton({
  variant = 'gold',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <button
      type="button"
      className={clsx(
        'cursor-pointer border-4 border-white font-pixel shadow-pixel-sm',
        'transition-[filter,transform] hover:brightness-110',
        'active:translate-x-0.75 active:translate-y-0.75 active:shadow-none',
        'focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-cyan',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
