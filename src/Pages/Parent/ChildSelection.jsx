import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, GraduationCap, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useParentChild } from '../../context/ParentChildContext'
import { formatGradeSection } from '../Student/studentPortalConfig'
import { PARENT_DASHBOARD_ROUTE } from './parentPortalConfig'
import { PORTAL_LOGO, PORTAL_LOGO_ALT } from '../../constants/portalLogo'
import { Button, Surface, UserAvatar } from '../../Common/ui'

const ChildSelection = () => {
    const navigate = useNavigate()
    const { logout } = useAuth()
    const { parentAccount, mappedChildren, selectChild } = useParentChild()

    const handleSelect = (studentId) => {
        const ok = selectChild(studentId)
        if (ok) {
            navigate(PARENT_DASHBOARD_ROUTE)
        }
    }

    return (
        <main className='relative min-h-screen w-full overflow-hidden bg-[radial-gradient(circle_at_top_left,#EEF0FF_0,transparent_40%),var(--erp-canvas)] font-inter'>
            <div className='mx-auto flex min-h-screen max-w-3xl flex-col px-4 py-10'>
                <div className='mb-10 flex items-center justify-between'>
                    <img src={PORTAL_LOGO} alt={PORTAL_LOGO_ALT} className='h-12 w-auto object-contain' />
                    <Button
                        variant='secondary'
                        onClick={() => {
                            logout()
                            navigate('/signin')
                        }}
                    >
                        <LogOut size={16} />
                        Sign out
                    </Button>
                </div>

                <div className='flex flex-1 flex-col justify-center'>
                    <h1 className='text-2xl font-semibold tracking-tight text-[var(--erp-ink)] sm:text-3xl'>
                        Welcome, {parentAccount?.name ?? 'Parent'}
                    </h1>
                    <p className='mt-2 mb-8 text-sm text-[var(--erp-slate)] sm:text-base'>
                        Select a student profile to review attendance, assignments, report cards, and fee receipts.
                    </p>

                    <h2 className='mb-4 text-sm font-semibold text-[var(--erp-slate)]'>Select student</h2>

                    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                        {mappedChildren.map((child) => (
                            <Surface key={child.id} className='flex flex-col justify-between gap-4 p-5'>
                                <div className='flex items-start gap-4'>
                                    <UserAvatar name={child.name} size='md' className='ring-2 ring-[#C7D2FE]' />
                                    <div className='min-w-0'>
                                        <h3 className='text-base font-semibold text-[var(--erp-ink)]'>{child.name}</h3>
                                        <p className='mt-0.5 flex items-center gap-1.5 text-sm text-[var(--erp-slate)]'>
                                            <GraduationCap size={14} className='text-[var(--erp-indigo)]' />
                                            {formatGradeSection(child)}
                                        </p>
                                        <p className='mt-1 font-mono text-xs text-[var(--erp-muted)]'>
                                            ID {child.id}
                                        </p>
                                    </div>
                                </div>
                                <Button
                                    variant='primary'
                                    className='w-full'
                                    onClick={() => handleSelect(child.id)}
                                >
                                    Open Student Portal
                                    <ArrowRight size={15} />
                                </Button>
                            </Surface>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    )
}

export default ChildSelection
