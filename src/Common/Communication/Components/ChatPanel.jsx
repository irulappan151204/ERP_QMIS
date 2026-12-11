import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
    Archive,
    ArchiveRestore,
    ArrowLeft,
    Check,
    CheckCheck,
    Copy,
    Download,
    FileSpreadsheet,
    FileText,
    Film,
    Image as ImageIcon,
    MessageCircle,
    MessageSquarePlus,
    Music,
    Pin,
    Presentation,
    Reply,
    Search,
    X,
} from 'lucide-react'
import UserAvatar from './UserAvatar'
import MessageComposer from './MessageComposer'
import { DIRECTORY_CONTACTS, getAttachmentKind } from '../communicationData'
import { formatMessageTime, groupMessagesByDate } from '../utils'
import Dialog from '../../ui/Dialog'

const attachmentIcon = (kind) => {
    if (kind === 'image') return ImageIcon
    if (kind === 'pdf' || kind === 'word') return FileText
    if (kind === 'excel') return FileSpreadsheet
    if (kind === 'powerpoint') return Presentation
    if (kind === 'audio') return Music
    if (kind === 'video') return Film
    return FileText
}

const StatusIcon = ({ status, mine }) => {
    if (status === 'read') return <CheckCheck size={13} className={mine ? 'text-white' : 'text-[var(--erp-indigo)]'} />
    if (status === 'delivered') return <CheckCheck size={13} className={mine ? 'text-white/75' : 'text-[var(--erp-slate)]'} />
    return <Check size={13} className={mine ? 'text-white/75' : 'text-[var(--erp-slate)]'} />
}

const ChatPanel = ({
    conversation,
    currentUser,
    loading,
    error,
    onBack,
    onSendMessage,
    onNewMessage,
    onQuickStart,
    onTogglePin,
    onToggleArchive,
    showBackButton,
}) => {
    const scrollRef = useRef(null)
    const activeConvId = conversation?.id ?? null
    const [replyState, setReplyState] = useState({ convId: null, text: null })
    const [previewImage, setPreviewImage] = useState(null)
    const [searchState, setSearchState] = useState({ convId: null, open: false, query: '' })
    const [copiedId, setCopiedId] = useState(null)

    const searchOpen = searchState.convId === activeConvId && searchState.open
    const chatSearch = searchState.convId === activeConvId ? searchState.query : ''
    const replyTo = replyState.convId === activeConvId ? replyState.text : null

    const visibleMessages = useMemo(() => {
        const msgs = conversation?.messages || []
        const q = chatSearch.trim().toLowerCase()
        if (!q) return msgs
        return msgs.filter(
            (m) =>
                (m.content || '').toLowerCase().includes(q) ||
                (m.attachment?.name || '').toLowerCase().includes(q)
        )
    }, [conversation?.messages, chatSearch])

    const grouped = useMemo(
        () => groupMessagesByDate(visibleMessages),
        [visibleMessages]
    )

    useEffect(() => {
        if (!scrollRef.current || chatSearch.trim()) return
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }, [conversation?.id, conversation?.messages?.length, chatSearch])

    if (loading) {
        return (
            <div className="flex h-full min-h-0 flex-1 flex-col bg-[var(--erp-canvas)]">
                <div className="flex animate-pulse items-center gap-3 border-b border-[var(--erp-line)] bg-white px-4 py-3.5">
                    <div className="h-10 w-10 rounded-full bg-slate-200/80" />
                    <div className="space-y-2">
                        <div className="h-3.5 w-36 rounded bg-slate-200/80" />
                        <div className="h-2.5 w-24 rounded bg-slate-100" />
                    </div>
                </div>
                <div className="flex-1 space-y-4 p-5">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={i}
                            className={`h-14 w-2/3 max-w-md animate-pulse rounded-2xl bg-slate-200/70 ${
                                i % 2 === 0 ? '' : 'ml-auto'
                            }`}
                        />
                    ))}
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex h-full flex-1 flex-col items-center justify-center bg-[var(--erp-canvas)] px-6 text-center">
                <p className="text-base font-semibold text-[var(--erp-ink)]">Conversation unavailable</p>
                <p className="mt-1 text-sm text-[var(--erp-slate)]">{error}</p>
                {onBack && (
                    <button
                        type="button"
                        onClick={onBack}
                        className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-[var(--erp-line)] bg-white px-4 py-2 text-xs font-semibold text-[var(--erp-ink)] hover:bg-slate-50 cursor-pointer"
                    >
                        <ArrowLeft size={14} /> Return to Messages
                    </button>
                )}
            </div>
        )
    }

    if (!conversation) {
        const quickContacts = DIRECTORY_CONTACTS.filter((c) => c.id !== currentUser?.id).slice(0, 4)
        return (
            <div className="flex h-full flex-1 flex-col items-center justify-center bg-[var(--erp-canvas)]/60 px-6 py-10 text-center">
                {showBackButton && (
                    <button
                        type="button"
                        onClick={onBack}
                        className="mb-4 inline-flex items-center gap-2 rounded-xl border border-[var(--erp-line)] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--erp-ink)] hover:bg-slate-50 lg:hidden cursor-pointer"
                    >
                        <ArrowLeft size={15} />
                        Back to Inbox
                    </button>
                )}

                <div className="w-full max-w-md rounded-2xl border border-[var(--erp-line)] bg-white p-6 shadow-2xs space-y-5">
                    <div className="space-y-2">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] border border-[#C7D2FE] text-[var(--erp-indigo)]">
                            <MessageCircle size={22} />
                        </div>
                        <h3 className="text-base font-bold text-[var(--erp-ink)]">Select a conversation</h3>
                        <p className="text-xs text-[var(--erp-slate)] leading-relaxed">
                            Pick an active thread from the inbox or message a colleague directly below.
                        </p>
                    </div>

                    {onQuickStart && quickContacts.length > 0 && (
                        <div className="space-y-2 text-left">
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--erp-slate)]">
                                Quick Connect
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {quickContacts.map((contact) => (
                                    <button
                                        key={contact.id}
                                        type="button"
                                        onClick={() => onQuickStart(contact)}
                                        className="flex items-center gap-2.5 rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)]/50 p-2.5 text-left hover:border-[var(--erp-indigo)] hover:bg-[#EEF2FF]/40 transition-colors cursor-pointer"
                                    >
                                        <UserAvatar name={contact.name} color={contact.avatarColor} size="sm" />
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-xs font-semibold text-[var(--erp-ink)]">{contact.name}</p>
                                            <p className="truncate text-[11px] text-[var(--erp-slate)]">{contact.role}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {onNewMessage && (
                        <button
                            type="button"
                            onClick={onNewMessage}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--erp-indigo)] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[var(--erp-indigo-strong)] transition-colors cursor-pointer"
                        >
                            <MessageSquarePlus size={15} />
                            Browse Full Staff Directory
                        </button>
                    )}
                </div>
            </div>
        )
    }

    const participant = conversation.participant

    const handleCopy = async (id, content) => {
        try {
            await navigator.clipboard.writeText(content || '')
            setCopiedId(id)
            setTimeout(() => setCopiedId(null), 1500)
        } catch {
            /* ignore */
        }
    }

    const handleDownload = (attachment) => {
        if (!attachment?.url || attachment.url === '#') return
        const link = document.createElement('a')
        link.href = attachment.url
        link.download = attachment.name || 'attachment'
        link.target = '_blank'
        link.rel = 'noreferrer'
        document.body.appendChild(link)
        link.click()
        link.remove()
    }

    return (
        <section className="flex h-full min-h-0 flex-1 flex-col bg-[var(--erp-canvas)]/50">
            <header className="sticky top-0 z-10 border-b border-[var(--erp-line)] bg-white px-3 py-3 sm:px-5">
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        {showBackButton && (
                            <button
                                type="button"
                                onClick={onBack}
                                className="rounded-xl border border-[var(--erp-line)] p-2 text-[var(--erp-slate)] hover:bg-[var(--erp-canvas)] lg:hidden cursor-pointer"
                                aria-label="Back to inbox"
                            >
                                <ArrowLeft size={16} />
                            </button>
                        )}
                        <UserAvatar name={participant.name} color={participant.avatarColor} />
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <p className="truncate text-sm font-bold text-[var(--erp-ink)]">{participant.name}</p>
                                <span className="rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-2 py-0.5 text-[11px] font-semibold text-[var(--erp-indigo)]">
                                    {participant.role}
                                </span>
                            </div>
                            <p className="truncate text-xs text-[var(--erp-slate)] mt-0.5">
                                {participant.department} · <span className="font-mono">{participant.employeeId}</span>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                        <button
                            type="button"
                            onClick={() => {
                                setSearchState((prev) => {
                                    const currentlyOpen = prev.convId === activeConvId && prev.open
                                    return currentlyOpen
                                        ? { convId: activeConvId, open: false, query: '' }
                                        : { convId: activeConvId, open: true, query: prev.convId === activeConvId ? prev.query : '' }
                                })
                            }}
                            aria-label="Search messages in thread"
                            title="Search inside conversation"
                            className={`inline-flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                                searchOpen
                                    ? 'border-[var(--erp-indigo)] bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                    : 'border-[var(--erp-line)] text-[var(--erp-slate)] hover:bg-[var(--erp-canvas)] hover:text-[var(--erp-ink)]'
                            }`}
                        >
                            <Search size={15} />
                        </button>
                        {onTogglePin && (
                            <button
                                type="button"
                                onClick={() => onTogglePin(conversation.id)}
                                aria-label={conversation.pinned ? 'Unpin conversation' : 'Pin conversation'}
                                title={conversation.pinned ? 'Unpin' : 'Pin thread'}
                                className={`inline-flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                                    conversation.pinned
                                        ? 'border-[var(--erp-indigo)] bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                        : 'border-[var(--erp-line)] text-[var(--erp-slate)] hover:bg-[var(--erp-canvas)] hover:text-[var(--erp-ink)]'
                                }`}
                            >
                                <Pin size={15} className={conversation.pinned ? 'fill-[var(--erp-indigo)]' : ''} />
                            </button>
                        )}
                        {onToggleArchive && (
                            <button
                                type="button"
                                onClick={() => onToggleArchive(conversation.id)}
                                aria-label={conversation.archived ? 'Restore conversation' : 'Archive conversation'}
                                title={conversation.archived ? 'Restore to Inbox' : 'Archive thread'}
                                className="inline-flex size-8 items-center justify-center rounded-lg border border-[var(--erp-line)] text-[var(--erp-slate)] hover:bg-[var(--erp-canvas)] hover:text-[var(--erp-ink)] transition-colors cursor-pointer"
                            >
                                {conversation.archived ? <ArchiveRestore size={15} /> : <Archive size={15} />}
                            </button>
                        )}
                    </div>
                </div>

                {searchOpen && (
                    <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)]/70 px-3 py-1.5">
                        <Search size={14} className="text-[var(--erp-slate)] shrink-0" />
                        <input
                            autoFocus
                            value={chatSearch}
                            onChange={(e) => setSearchState({ convId: activeConvId, open: true, query: e.target.value })}
                            placeholder="Filter messages or filenames..."
                            className="w-full bg-transparent text-xs text-[var(--erp-ink)] outline-none placeholder:text-[var(--erp-slate)]"
                        />
                        {chatSearch && (
                            <span className="text-[11px] font-medium text-[var(--erp-slate)] shrink-0">
                                {visibleMessages.length} found
                            </span>
                        )}
                        <button
                            type="button"
                            onClick={() => setSearchState({ convId: activeConvId, open: false, query: '' })}
                            aria-label="Close message search"
                            className="rounded p-0.5 text-[var(--erp-slate)] hover:text-[var(--erp-ink)] cursor-pointer"
                        >
                            <X size={14} />
                        </button>
                    </div>
                )}
            </header>

            <div ref={scrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-4 sm:px-6 ui-scrollbar">
                {grouped.length === 0 ? (
                    <div className="flex h-full items-center justify-center text-xs text-[var(--erp-slate)]">
                        No messages match &ldquo;{chatSearch}&rdquo;.
                    </div>
                ) : (
                    grouped.map((item) => {
                        if (item.type === 'separator') {
                            return (
                                <div key={item.id} className="flex items-center justify-center py-2">
                                    <span className="rounded-full border border-[var(--erp-line)] bg-white px-3 py-0.5 text-[11px] font-semibold text-[var(--erp-slate)] shadow-2xs">
                                        {item.label}
                                    </span>
                                </div>
                            )
                        }

                        const message = item.message
                        const mine = message.senderId === currentUser.id
                        const senderName = mine ? currentUser.name : participant.name
                        const senderColor = mine ? currentUser.avatarColor : participant.avatarColor
                        const kind = message.attachment
                            ? getAttachmentKind(message.attachment.type, message.attachment.name)
                            : null
                        const Icon = kind ? attachmentIcon(kind) : null

                        return (
                            <div
                                key={message.id}
                                className={`group flex gap-2.5 ${mine ? 'flex-row-reverse' : 'flex-row'}`}
                            >
                                <UserAvatar name={senderName} color={senderColor} size="sm" />
                                <div className={`max-w-[82%] sm:max-w-[72%] ${mine ? 'items-end' : 'items-start'} flex flex-col`}>
                                    <div className={`relative rounded-2xl px-3.5 py-2.5 shadow-2xs ${
                                        mine
                                            ? 'rounded-tr-sm bg-[var(--erp-indigo)] text-white'
                                            : 'rounded-tl-sm border border-[var(--erp-line)] bg-white text-[var(--erp-ink)]'
                                    }`}>
                                        {!mine && (
                                            <p className="mb-1 text-[11px] font-semibold text-[var(--erp-indigo)]">
                                                {senderName}
                                            </p>
                                        )}

                                        {message.replyTo && (
                                            <div className={`mb-2 rounded-lg border-l-2 px-2.5 py-1.5 text-xs ${
                                                mine
                                                    ? 'border-white/70 bg-white/15 text-white/90'
                                                    : 'border-[var(--erp-indigo)] bg-[var(--erp-canvas)] text-[var(--erp-slate)]'
                                            }`}>
                                                {message.replyTo}
                                            </div>
                                        )}

                                        {message.content && (
                                            <p className="whitespace-pre-wrap text-sm leading-relaxed">
                                                {message.content}
                                            </p>
                                        )}

                                        {message.attachment && (
                                            <div className={message.content ? 'mt-2' : ''}>
                                                {kind === 'image' && message.attachment.url !== '#' ? (
                                                    <button
                                                        type="button"
                                                        onClick={() => setPreviewImage(message.attachment.url)}
                                                        className="block overflow-hidden rounded-xl border border-black/10 cursor-pointer"
                                                    >
                                                        <img
                                                            src={message.attachment.url}
                                                            alt={message.attachment.name}
                                                            className="max-h-56 w-full object-cover"
                                                        />
                                                    </button>
                                                ) : (
                                                    <div className={`flex items-center gap-2.5 rounded-xl px-3 py-2 ${
                                                        mine ? 'bg-white/15' : 'border border-[var(--erp-line)] bg-[var(--erp-canvas)]'
                                                    }`}>
                                                        {Icon && <Icon size={17} className="shrink-0" />}
                                                        <div className="min-w-0 flex-1">
                                                            <p className="truncate text-xs font-semibold">
                                                                {message.attachment.name}
                                                            </p>
                                                            <p className={`text-[11px] ${mine ? 'text-white/80' : 'text-[var(--erp-slate)]'}`}>
                                                                {message.attachment.size}
                                                            </p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        <div className={`mt-1.5 flex items-center gap-1.5 text-[10px] ${
                                            mine ? 'justify-end text-white/80' : 'text-[var(--erp-slate)]'
                                        }`}>
                                            <span>{formatMessageTime(message.createdAt)}</span>
                                            {mine && <StatusIcon status={message.status} mine={mine} />}
                                        </div>
                                    </div>

                                    <div className={`mt-1 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100 ${
                                        mine ? 'flex-row-reverse' : ''
                                    }`}>
                                        <button
                                            type="button"
                                            className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium text-[var(--erp-slate)] hover:bg-white hover:text-[var(--erp-indigo)] cursor-pointer"
                                            onClick={() => setReplyState({ convId: activeConvId, text: message.content || message.attachment?.name })}
                                        >
                                            <Reply size={11} /> Reply
                                        </button>
                                        <button
                                            type="button"
                                            className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium text-[var(--erp-slate)] hover:bg-white hover:text-[var(--erp-indigo)] cursor-pointer"
                                            onClick={() => handleCopy(message.id, message.content || message.attachment?.name)}
                                        >
                                            {copiedId === message.id ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
                                            {copiedId === message.id ? 'Copied' : 'Copy'}
                                        </button>
                                        {message.attachment && (
                                            <button
                                                type="button"
                                                className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium text-[var(--erp-slate)] hover:bg-white hover:text-[var(--erp-indigo)] cursor-pointer"
                                                onClick={() => handleDownload(message.attachment)}
                                            >
                                                <Download size={11} /> Save
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )
                    })
                )}
            </div>

            {replyTo && (
                <div className="flex items-center justify-between gap-3 border-t border-[var(--erp-line)] bg-[#EEF2FF]/60 px-4 py-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                        <Reply size={13} className="text-[var(--erp-indigo)] shrink-0" />
                        <span className="truncate font-medium text-[var(--erp-ink)]">Replying to: {replyTo}</span>
                    </div>
                    <button
                        type="button"
                        onClick={() => setReplyState({ convId: activeConvId, text: null })}
                        aria-label="Cancel reply"
                        className="rounded-md p-1 text-[var(--erp-slate)] hover:bg-white hover:text-[var(--erp-ink)] cursor-pointer"
                    >
                        <X size={13} />
                    </button>
                </div>
            )}

            <div className="sticky bottom-0">
                <MessageComposer
                    hasReply={Boolean(replyTo)}
                    onCancelReply={() => setReplyState({ convId: activeConvId, text: null })}
                    onSend={({ text, files }) => {
                        onSendMessage({ text, files, replyTo })
                        setReplyState({ convId: activeConvId, text: null })
                    }}
                />
            </div>

            <Dialog
                open={Boolean(previewImage)}
                onClose={() => setPreviewImage(null)}
                title='Image preview'
                size='full'
                contentClassName='flex items-center justify-center bg-[var(--erp-canvas)]'
            >
                {previewImage && (
                    <img
                        src={previewImage}
                        alt='Message attachment preview'
                        className='max-h-[75dvh] max-w-full rounded-xl object-contain'
                    />
                )}
            </Dialog>
        </section>
    )
}

export default ChatPanel
