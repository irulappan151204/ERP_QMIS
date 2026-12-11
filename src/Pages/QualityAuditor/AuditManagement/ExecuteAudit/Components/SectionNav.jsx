import React from 'react'

const SectionNav = ({ sections, activeSectionId, sectionStats, onNavigate }) => (
    <nav className='bg-white rounded-2xl shadow-xs border border-[var(--erp-canvas)] overflow-hidden'>
        <p className='text-xs font-semibold text-slate-600 uppercase tracking-wide px-4 py-3 border-b border-[var(--erp-canvas)] bg-[var(--erp-canvas)]'>
            Sections
        </p>
        <ul className='flex flex-col'>
            {sections.map((section) => {
                const stats = sectionStats[section.id] ?? { findings: 0, answered: 0, total: 0 }
                const isActive = activeSectionId === section.id

                return (
                    <li key={section.id}>
                        <button
                            type='button'
                            onClick={() => onNavigate(section.id)}
                            className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left border-l-4 transition-colors duration-200 cursor-pointer ${
                                isActive
                                    ? 'border-l-[var(--erp-indigo)] bg-[var(--erp-indigo)]/5 text-[var(--erp-indigo)]'
                                    : 'border-l-transparent text-[var(--erp-slate)] hover:bg-[#E0E7FF] hover:text-[var(--erp-ink)]'
                            }`}
                        >
                            <span className={`text-sm truncate ${isActive ? 'font-semibold' : 'font-medium'}`}>
                                {section.title}
                            </span>
                            <span className='flex items-center gap-2 shrink-0'>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${
                                    isActive ? 'bg-[var(--erp-indigo)]/15 text-[var(--erp-indigo)]' : 'bg-[var(--erp-canvas)] text-slate-600'
                                }`}>
                                    {stats.answered}/{stats.total}
                                </span>
                                {stats.findings > 0 && (
                                    <span className='text-xs font-semibold text-[#DC2626]'>{stats.findings}</span>
                                )}
                            </span>
                        </button>
                    </li>
                )
            })}
        </ul>
    </nav>
)

export default SectionNav
