interface SectionHeaderProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}: SectionHeaderProps) {
  const centered = align === 'center'
  return (
    <div className={`mb-12 sm:mb-16 ${centered ? 'text-center max-w-2xl mx-auto' : 'max-w-xl'} ${className}`}>
      <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-600 mb-3">
        <span className="w-8 h-px bg-gradient-to-r from-transparent to-primary-400" />
        {eyebrow}
        <span className="w-8 h-px bg-gradient-to-l from-transparent to-primary-400" />
      </p>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-gray-900 tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className={`mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 leading-relaxed ${centered ? '' : ''}`}>
          {description}
        </p>
      )}
    </div>
  )
}
