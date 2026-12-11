import React, { useEffect, useRef, useState } from 'react'
import { FileText, Paperclip, SendHorizontal, X } from 'lucide-react'
import { ACCEPTED_FILE_TYPES, formatFileSize } from '../communicationData'

const MessageComposer = ({ disabled, onSend, onCancelReply, hasReply }) => {
    const [text, setText] = useState('')
    const [pendingFiles, setPendingFiles] = useState([])
    const fileInputRef = useRef(null)
    const textareaRef = useRef(null)

    useEffect(() => {
        if (hasReply) textareaRef.current?.focus()
    }, [hasReply])

    const handleSend = () => {
        const trimmed = text.trim()
        if (!trimmed && pendingFiles.length === 0) return
        onSend({ text: trimmed, files: pendingFiles })
        setText('')
        setPendingFiles([])
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Escape' && hasReply && onCancelReply) {
            e.preventDefault()
            onCancelReply()
            return
        }
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    const handleFiles = (fileList) => {
        const files = Array.from(fileList || [])
        if (!files.length) return
        setPendingFiles((prev) => [...prev, ...files])
    }

    const canSend = !disabled && (Boolean(text.trim()) || pendingFiles.length > 0)

    return (
        <div className="shrink-0 border-t border-[var(--erp-line)] bg-white px-3 py-3 sm:px-5 sm:py-3.5">
            {pendingFiles.length > 0 && (
                <div className="mb-2.5 flex flex-wrap gap-2">
                    {pendingFiles.map((file, index) => (
                        <span
                            key={`${file.name}-${index}`}
                            className="inline-flex items-center gap-2 rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)] px-2.5 py-1.5 text-xs font-medium text-[var(--erp-ink)]"
                        >
                            <FileText size={13} className="text-[var(--erp-indigo)] shrink-0" />
                            <span className="max-w-[180px] truncate">{file.name}</span>
                            {file.size ? (
                                <span className="text-[11px] text-[var(--erp-slate)]">{formatFileSize(file.size)}</span>
                            ) : null}
                            <button
                                type="button"
                                aria-label={`Remove ${file.name}`}
                                className="rounded p-0.5 text-[var(--erp-slate)] hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                                onClick={() => setPendingFiles((prev) => prev.filter((_, i) => i !== index))}
                            >
                                <X size={13} />
                            </button>
                        </span>
                    ))}
                </div>
            )}

            <div className="flex items-end gap-2 rounded-2xl border border-[var(--erp-line)] bg-[var(--erp-canvas)]/70 p-2 transition-all focus-within:border-[var(--erp-indigo)] focus-within:bg-white focus-within:ring-2 focus-within:ring-[var(--erp-indigo)]/15">
                <button
                    type="button"
                    disabled={disabled}
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-[var(--erp-slate)] hover:bg-white hover:text-[var(--erp-indigo)] hover:shadow-2xs transition-colors disabled:opacity-50 cursor-pointer"
                    aria-label="Attach file"
                    title="Attach document, image or media"
                >
                    <Paperclip size={18} />
                </button>
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept={ACCEPTED_FILE_TYPES}
                    className="hidden"
                    onChange={(e) => {
                        handleFiles(e.target.files)
                        e.target.value = ''
                    }}
                />

                <textarea
                    ref={textareaRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={disabled}
                    rows={1}
                    placeholder="Write a message… (Enter to send)"
                    className="max-h-32 min-h-[38px] flex-1 resize-none bg-transparent px-1.5 py-2 text-sm text-[var(--erp-ink)] outline-none placeholder:text-[var(--erp-slate)] disabled:opacity-50"
                />

                <button
                    type="button"
                    disabled={!canSend}
                    onClick={handleSend}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-[var(--erp-indigo)] px-4 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[var(--erp-indigo-strong)] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                >
                    <span>Send</span>
                    <SendHorizontal size={15} />
                </button>
            </div>
        </div>
    )
}

export default MessageComposer
