import React, { useMemo, useState } from 'react'
import { Bell, Search, X } from 'lucide-react'
import { STAFF_NOTIFICATIONS } from '../../Notifications/staffNotificationsData'
import { getActivityLogs } from '../../demoDomain/activityLog'
import { ENTERPRISE_USER_DIRECTORY } from '../../../Pages/Authentication/enterpriseUserDirectory'
import UserAvatar from '../../ui/UserAvatar'

const STORAGE_KEY = 'schoolerp-notifications-v2'

const RightInfoDrawer = ({ open, onClose }) => {
    const [searchContact, setSearchContact] = useState('')

    const notifications = useMemo(() => {
        if (!open) return []
        try {
            const raw = localStorage.getItem(STORAGE_KEY)
            if (raw) {
                const parsed = JSON.parse(raw)
                if (Array.isArray(parsed) && parsed.length > 0) return parsed.slice(0, 4)
            }
        } catch {
            /* fallback to seed */
        }
        return (STAFF_NOTIFICATIONS || []).slice(0, 4)
    }, [open])

    const recentActivities = useMemo(() => {
        if (!open) return []
        return getActivityLogs().slice(0, 5)
    }, [open])

    const contacts = useMemo(() => {
        const list = (ENTERPRISE_USER_DIRECTORY || []).filter((u) => u && u.status === 'Active')
        const q = searchContact.trim().toLowerCase()
        if (!q) return list.slice(0, 8)
        return list
            .filter(
                (u) =>
                    String(u.name || '').toLowerCase().includes(q) ||
                    String(u.roleLabel || '').toLowerCase().includes(q) ||
                    String(u.department || '').toLowerCase().includes(q)
            )
            .slice(0, 10)
    }, [searchContact])

    if (!open) return null

    return (
        <aside
            aria-label='Campus Activity and Directory'
            className='fixed right-0 top-[4.75rem] z-190 flex h-[calc(100vh-4.75rem)] w-[300px] flex-col border-l border-slate-200 bg-white shadow-xl transition-[width] duration-200 lg:shadow-none'
        >
            <div className='flex items-center justify-between border-b border-slate-100 px-5 py-3.5'>
                <div className='flex items-center gap-2'>
                    <div className='size-2 rounded-full bg-emerald-500' />
                    <h2 className='text-sm font-semibold tracking-tight text-slate-900'>Activity & Directory</h2>
                </div>
                <button
                    type='button'
                    onClick={onClose}
                    aria-label='Close drawer'
                    className='rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700 cursor-pointer'
                >
                    <X size={16} />
                </button>
            </div>

            <div className='flex-1 space-y-6 overflow-y-auto p-4 sidebar-scroll-hide'>
                <section>
                    <div className='mb-3 flex items-center justify-between'>
                        <h3 className='text-xs font-semibold text-slate-600'>Recent Notices</h3>
                        <span className='rounded-full bg-[#EEF2FF] px-2 py-0.5 text-xs font-semibold text-[var(--erp-indigo)]'>
                            {notifications.filter((n) => !n.isRead).length} Unread
                        </span>
                    </div>
                    <div className='space-y-2.5'>
                        {notifications.map((item) => (
                            <article
                                key={item.id}
                                className={`flex items-start gap-2.5 rounded-xl p-2.5 transition-colors hover:bg-slate-50 ${
                                    !item.isRead ? 'bg-[#EEF2FF]/40' : ''
                                }`}
                            >
                                <div className='mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[var(--erp-indigo)]'>
                                    <Bell size={13} />
                                </div>
                                <div className='min-w-0 flex-1'>
                                    <p className='text-xs font-semibold text-slate-800 leading-snug'>{item.title}</p>
                                    <p className='mt-0.5 text-xs text-slate-500 line-clamp-2'>{item.message}</p>
                                    <span className='mt-1 block text-xs text-slate-500'>{item.date || item.postedBy}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <hr className='border-slate-100' />

                <section>
                    <div className='mb-3 flex items-center justify-between'>
                        <h3 className='text-xs font-semibold text-slate-600'>Recent Activity</h3>
                        <span className='text-xs text-slate-500'>{recentActivities.length} events</span>
                    </div>
                    <div className='space-y-3'>
                        {recentActivities.map((act) => (
                            <div key={act.id} className='flex items-start gap-2.5'>
                                <UserAvatar name={act.actor || 'System'} size='xs' />
                                <div className='min-w-0 flex-1 text-xs'>
                                    <p className='font-semibold text-slate-800 leading-snug'>
                                        {act.module} · {act.action}
                                    </p>
                                    <p className='mt-0.5 text-xs text-slate-500 line-clamp-1'>
                                        {act.details || act.actor}
                                    </p>
                                    <span className='mt-0.5 block text-xs text-slate-500'>
                                        {act.actor}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <hr className='border-slate-100' />

                <section>
                    <div className='mb-2.5 flex items-center justify-between'>
                        <h3 className='text-xs font-semibold text-slate-600'>School Directory</h3>
                        <span className='text-xs text-slate-500'>{contacts.length} shown</span>
                    </div>

                    <div className='relative mb-2.5'>
                        <Search size={13} className='absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500' />
                        <input
                            type='search'
                            value={searchContact}
                            onChange={(e) => setSearchContact(e.target.value)}
                            placeholder='Search staff or role...'
                            className='w-full rounded-lg border border-slate-200 bg-slate-50/70 py-1.5 pl-7 pr-2.5 text-xs text-slate-700 placeholder:text-slate-500 focus:border-[var(--erp-indigo)] focus:bg-white focus:outline-none'
                        />
                    </div>

                    <div className='space-y-1.5'>
                        {contacts.map((contact) => (
                            <div
                                key={contact.id}
                                className='flex items-center gap-2.5 rounded-lg p-1.5 hover:bg-slate-50 transition-colors'
                            >
                                <UserAvatar name={contact.name} size='xs' />
                                <div className='min-w-0 flex-1'>
                                    <p className='truncate text-xs font-medium text-slate-800'>{contact.name}</p>
                                    <p className='truncate text-xs text-slate-500'>{contact.roleLabel}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </aside>
    )
}

export default RightInfoDrawer
