import clsx from 'clsx';

export default function SectionTitle({ children, className}) {
    return (
        <h2 
        className={clsx(
            'mb-6 font-pixel text-base text-gold sm:text-lg',
            className
        )}
        >
            {children}
        </h2>
    )
}