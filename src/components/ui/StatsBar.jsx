import { useEffect, useState } from 'react'
import clsx from 'clsx'
export default function StatsBar({
  label,
  value,
  color = 'bg-cyan',
  className,
}) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const id = setTimeout(() => setWidth(value), 80)
    return () => clearTimeout(id)
  }, [value])
  return (
    <div className={clsx('flex items-center gap-3', className)}>
      <span className="w-28 shrink-0 text-2xl sm:w-36">{label}</span>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-4.5 flex-1 border-[3px] border-white bg-ink-deep"
      >
        <div
          className={clsx(
            'h-full transition-[width] duration-1000 ease-[steps(11)]',
            color,
          )}
          style={{ width: `${width}%` }}
        ></div>
      </div>
    </div>
  )
}
