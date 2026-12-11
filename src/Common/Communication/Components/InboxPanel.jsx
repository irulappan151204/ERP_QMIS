import React, { useEffect, useRef, useState } from 'react'
import {
    Archive,
    ArchiveRestore,
    EllipsisVertical,
    MessageSquarePlus,
    Pin,
    RefreshCw,
    Search,
    Trash2,
    X,
} from 'lucide-react'
import UserAvatar from './UserAvatar'
import { formatConversationTime, isRecentConversation } from '../utils'

const FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'unread', label: 'Unread' },
    { key: 'recent', label: 'Recent' },
    { key: 'archived', label: 'Archived' },
]

const InboxPanel = ({
    conversations,
    selectedId,
    search,
    onSearchChange,
    filter,
    onFilterChange,
    loading,
    onRefresh,
    onNewMessage,
    onOpenConversation,
    onTogglePin,
    onToggleArchive,
    onDelete,
}) => {
    const [menuOpenId, setMenuOpenId] = useState(null)
    const listRef = useRef(null)

    useEffect(() => {
        if (!menuOpenId) return undefined

        const handlePointerDown = (event) => {
            if (listRef.current && !listRef.current.contains(event.target)) {
                setMenuOpenId(null)
            }
        }

        document.addEventListener('pointerdown', handlePointerDown)
        return () => document.removeEventListener('pointerdown', handlePointerDown)
    }, [menuOpenId])

    const activeUnreadCount = conversations.filter((c) => !c.deleted && !c.archived && c.unreadCount > 0).length

    const filtered = conversations
        .filter((conv) => {
            if (conv.deleted) return false
            if (filter === 'archived') {
                if (!conv.archived) return false
            } else if (conv.archived) {
                return false
            }
            const q = search.trim().toLowerCase()
            if (q) {
                const haystack = [
                    conv.participant.name,
                    conv.participant.employeeId,
                    conv.participant.role,
                    conv.participant.department,
                    conv.lastMessage,
                ]
                    .join(' ')
                    .toLowerCase()
                if (!haystack.includes(q)) return false
            }
            if (filter === 'unread') return conv.unreadCount > 0
            if (filter === 'recent') return isRecentConversation(conv.lastMessageAt)
            return true
        })
        .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))

    return (
        <aside className="flex h-full min-h-0 w-full flex-col border-r border-[var(--erp-line)] bg-white lg:w-[340px] xl:w-[360px]">
            <div className="shrink-0 space-y-3 border-b border-[var(--erp-line)] p-4">
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                        <h2 className="text-base font-bold text-[var(--erp-ink)] tracking-tight">Messages</h2>
                        {activeUnreadCount > 0 && (
                            <span className="rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-2 py-0.5 text-[11px] font-bold text-[var(--erp-indigo)]">
                                {activeUnreadCount} unread
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-1.5">
                        <button
                            type="button"
                            onClick={onRefresh}
                            className="inline-flex size-9 items-center justify-center rounded-xl border border-[var(--erp-line)] text-[var(--erp-slate)] hover:bg-[var(--erp-canvas)] hover:text-[var(--erp-ink)] transition-colors cursor-pointer"
                            title="Refresh conversations"
                            aria-label="Refresh conversations"
                        >
                            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
                        </button>
                        <button
                            type="button"
                            onClick={onNewMessage}
                            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[var(--erp-indigo)] px-3 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[var(--erp-indigo-strong)] cursor-pointer"
                        >
                            <MessageSquarePlus size={15} />
                            <span className="hidden sm:inline">New Message</span>
                        </button>
                    </div>
                </div>

                <div className="relative">
                    <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--erp-slate)]" />
                    <input
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search people, roles, or messages..."
                        className="w-full rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)]/70 py-2 pl-9 pr-8 text-xs text-[var(--erp-ink)] outline-none transition-colors placeholder:text-[var(--erp-slate)] focus:border-[var(--erp-indigo)] focus:bg-white focus:ring-2 focus:ring-[var(--erp-indigo)]/15"
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            aria-label="Clear search"
                            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--erp-slate)] hover:text-[var(--erp-ink)] cursor-pointer"
                        >
                            <X size={13} />
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-4 gap-1 rounded-xl bg-[var(--erp-canvas)] p-1 border border-[var(--erp-line)]">
                    {FILTERS.map((item) => (
                        <button
                            key={item.key}
                            type="button"
                            onClick={() => onFilterChange(item.key)}
                            className={`rounded-lg py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                                filter === item.key
                                    ? 'bg-white text-[var(--erp-indigo)] shadow-2xs border border-[var(--erp-line)]/60'
                                    : 'text-[var(--erp-slate)] hover:text-[var(--erp-ink)]'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto ui-scrollbar">
                {loading ? (
                    <div className="space-y-3 p-4">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div key={index} className="flex animate-pulse gap-3 rounded-xl p-2">
                                <div className="h-10 w-10 rounded-full bg-slate-200/80 shrink-0" />
                                <div className="flex-1 space-y-2 py-1">
                                    <div className="h-3 w-1/2 rounded bg-slate-200/80" />
                                    <div className="h-2.5 w-3/4 rounded bg-slate-100" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center px-6 py-14 text-center">
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] border border-[#C7D2FE] text-[var(--erp-indigo)]">
                            <Search size={20} />
                        </div>
                        <p className="text-sm font-semibold text-[var(--erp-ink)]">No matching conversations</p>
                        <p className="mt-1 text-xs text-[var(--erp-slate)] max-w-[220px]">
                            {filter === 'archived'
                                ? 'Archived threads will appear here cleanly when you archive a chat.'
                                : 'Adjust your filter or start a new message with any school member.'}
                        </p>
                        {filter !== 'archived' && (
                            <button
                                type="button"
                                onClick={onNewMessage}
                                className="mt-4 rounded-xl bg-[var(--erp-indigo)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--erp-indigo-strong)] transition-colors cursor-pointer"
                            >
                                Start Conversation
                            </button>
                        )}
                    </div>
                ) : (
                    <ul className="divide-y divide-[var(--erp-line)]/70 p-2 space-y-0.5">
                        {filtered.map((conv) => {
                            const active = selectedId === conv.id
                            return (
                                <li key={conv.id} className="relative group">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMenuOpenId(null)
                                            onOpenConversation(conv.id)
                                        }}
                                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 pr-9 text-left transition-colors cursor-pointer ${
                                            active
                                                ? 'bg-[#EEF2FF] ring-1 ring-[#C7D2FE]'
                                                : 'hover:bg-[var(--erp-canvas)]'
                                        }`}
                                    >
                                        <UserAvatar
                                            name={conv.participant.name}
                                            color={conv.participant.avatarColor}
                                        />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center justify-between gap-2">
                                                <div className="flex items-center gap-1.5 min-w-0">
                                                    {conv.pinned && (
                                                        <Pin size={11} className="text-[var(--erp-indigo)] shrink-0 fill-[var(--erp-indigo)]" />
                                                    )}
                                                    <p className={`truncate text-sm ${conv.unreadCount > 0 ? 'font-bold text-[var(--erp-ink)]' : 'font-semibold text-[var(--erp-ink)]'}`}>
                                                        {conv.participant.name}
                                                    </p>
                                                </div>
                                                <span className="shrink-0 text-[11px] font-medium text-[var(--erp-slate)]">
                                                    {formatConversationTime(conv.lastMessageAt)}
                                                </span>
                                            </div>

                                            <p className="truncate text-[11px] font-medium text-[var(--erp-slate)] mt-0.5">
                                                {conv.participant.role} · {conv.participant.department}
                                            </p>

                                            <div className="mt-1 flex items-center justify-between gap-2">
                                                <p
                                                    className={`truncate text-xs ${
                                                        conv.unreadCount > 0
                                                            ? 'font-semibold text-[var(--erp-ink)]'
                                                            : 'text-[var(--erp-slate)]'
                                                    }`}
                                                >
                                                    {conv.lastMessage}
                                                </p>
                                                {conv.unreadCount > 0 && (
                                                    <span className="inline-flex h-4.5 min-w-4.5 shrink-0 items-center justify-center rounded-full bg-[var(--erp-indigo)] px-1.5 text-[10px] font-bold text-white">
                                                        {conv.unreadCount}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            setMenuOpenId((prev) => (prev === conv.id ? null : conv.id))
                                        }}
                                        className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[var(--erp-slate)] hover:bg-white hover:text-[var(--erp-ink)] hover:shadow-2xs transition cursor-pointer ${
                                            menuOpenId === conv.id ? 'opacity-100 bg-white' : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
                                        }`}
                                        aria-label="Conversation actions"
                                    >
                                        <EllipsisVertical size={15} />
                                    </button>

                                    {menuOpenId === conv.id && (
                                        <div className="absolute right-2 top-12 z-30 w-44 rounded-xl border border-[var(--erp-line)] bg-white p-1.5 shadow-lg space-y-0.5 text-xs">
                                            {onTogglePin && (
                                                <button
                                                    type="button"
                                                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left font-medium text-[var(--erp-ink)] hover:bg-[var(--erp-canvas)] cursor-pointer"
                                                    onClick={() => {
                                                        onTogglePin(conv.id)
                                                        setMenuOpenId(null)
                                                    }}
                                                >
                                                    <Pin size={13} className="text-[var(--erp-indigo)]" />
                                                    {conv.pinned ? 'Unpin Chat' : 'Pin to Top'}
                                                </button>
                                            )}
                                            {onToggleArchive && (
                                                <button
                                                    type="button"
                                                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left font-medium text-[var(--erp-ink)] hover:bg-[var(--erp-canvas)] cursor-pointer"
                                                    onClick={() => {
                                                        onToggleArchive(conv.id)
                                                        setMenuOpenId(null)
                                                    }}
                                                >
                                                    {conv.archived ? <ArchiveRestore size={13} /> : <Archive size={13} />}
                                                    {conv.archived ? 'Restore to Inbox' : 'Archive Chat'}
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                                                onClick={() => {
                                                    onDelete(conv.id)
                                                    setMenuOpenId(null)
                                                }}
                                            >
                                                <Trash2 size={13} /> Remove Chat
                                            </button>
                                        </div>
                                    )}
                                </li>
                            )
                        })}
                    </ul>
                )}
            </div>
        </aside>
    )
}

export default InboxPanel
