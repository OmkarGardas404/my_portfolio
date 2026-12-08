import clsx from 'clsx'

export default function PixelPanel({
  title,
  as: Tag = 'section',
  className,
  children,
}) {
  return (
    <Tag
      className={clsx(
        'min-w-0 border-4 border-white bg-panel p-5 shadow-pixel sm:p-6',
        className,
      )}
    >
      {title && <h2 className="mb-4 font-pixel text-sm text-gold">{title}</h2>}
      {children}
    </Tag>
  )
}
