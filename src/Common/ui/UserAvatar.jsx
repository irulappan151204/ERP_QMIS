import React from 'react'

const TONE_CLASSES = [
    'bg-[#EEF2FF] text-[#1E40AF]',
    'bg-[#EEF2FF] text-[#3F46C7]',
    'bg-[#E6F7F7] text-[#087E8B]',
    'bg-[#EAF7EF] text-[#176B3A]',
    'bg-[#FFF4D6] text-[#7A3E00]',
]

const SIZE_CLASSES = {
    xs: 'size-7 text-xs',
    sm: 'size-9 text-xs',
    md: 'size-10 text-sm',
    lg: 'size-20 text-xl',
}

export const getInitials = (name = '') => {
    const parts = String(name || '')
        .trim()
        .split(/\s+/)
        .filter(Boolean)
    if (parts.length === 0) return 'U'
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

const getToneClass = (name = '') => {
    let hash = 0
    for (let i = 0; i < name.length; i += 1) {
        hash = (hash * 31 + name.charCodeAt(i)) % TONE_CLASSES.length
    }
    return TONE_CLASSES[Math.abs(hash) % TONE_CLASSES.length]
}

const UserAvatar = ({ name = 'User', src = '', size = 'sm', className = '' }) => {
    const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.sm
    if (src) {
        return (
            <img
                src={src}
                alt={name}
                className={`rounded-full object-cover shrink-0 ${sizeClass} ${className}`}
            />
        )
    }

    return (
        <span
            aria-label={name}
            className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold select-none ${sizeClass} ${getToneClass(name)} ${className}`}
        >
            {getInitials(name)}
        </span>
    )
}

export default UserAvatar
