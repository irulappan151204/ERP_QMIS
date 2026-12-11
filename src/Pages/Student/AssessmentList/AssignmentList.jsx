import React, { useMemo, useState } from 'react'
import { Download, Eye, FileText, Upload } from 'lucide-react'
import { toast } from 'react-toastify'
import pdf_icon from '../../../assets/images/pdf-icon.png'
import {
    Button,
    DataTable,
    DataToolbar,
    Dialog,
    PageHeader,
    Pagination,
    StatusBadge,
    Surface,
} from '../../../Common/ui'
import SubmitAssignModal from './Components/SubmitAssignModal'
import {
    getHomeFunItems,
} from '../../Teacher/StudentDeliverables/HomeFun/homeFunData'
import {
    getStudentSubmissionStatus,
} from '../StudentDeliverables/studentHomeFunSubmissions'
import { useActiveStudent } from '../../../context/ActiveStudentContext'

const FALLBACK_ASSIGNMENTS = [
    {
        id: 'HF-1001',
        title: 'Algebra Homework',
        subject: 'Mathematics',
        teacher: 'Mr. Ravi',
        assignedDate: '01-08-2025',
        dueDate: '10-08-2025',
        description: 'Solve algebra equations from chapter 3 and practice exercises 3.1 to 3.4.',
        fileName: 'Maths_Questions.pdf',
        status: 'Submitted',
    },
    {
        id: 'HF-1002',
        title: 'Geometry Proofs Assignment',
        subject: 'Mathematics',
        teacher: 'Mr. Ravi',
        assignedDate: '01-08-2025',
        dueDate: '10-08-2025',
        description: 'Complete triangle congruence proofs from chapter 4.',
        fileName: 'Maths_Questions.pdf',
        status: 'Late',
    },
    {
        id: 'HF-1003',
        title: 'Chemical Reactions & Equations',
        subject: 'Science',
        teacher: 'Mrs. Divya',
        assignedDate: '05-08-2025',
        dueDate: '15-08-2025',
        description: 'Balance given redox reactions and submit lab observations.',
        fileName: 'Science_Lab_Assignment.pdf',
        status: 'Pending',
    },
]

const parseFlexibleDate = (value) => {
    if (!value) return null
    const str = String(value).trim()
    const dmy = /^(\d{2})-(\d{2})-(\d{4})$/.exec(str)
    if (dmy) return new Date(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1]))
    const ymd = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str)
    if (ymd) return new Date(Number(ymd[1]), Number(ymd[2]) - 1, Number(ymd[3]))
    const parsed = new Date(str)
    return Number.isNaN(parsed.getTime()) ? null : parsed
}

const AssignmentList = () => {
    const { activeStudentId } = useActiveStudent()
    const [searchQuery, setSearchQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState('')
    const [fromDate, setFromDate] = useState('')
    const [toDate, setToDate] = useState('')
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [selectedAssignment, setSelectedAssignment] = useState(null)
    const [submitTarget, setSubmitTarget] = useState(null)
    const [submitAssignModal, setSubmitAssignModal] = useState(false)
    const [refreshKey, setRefreshKey] = useState(0)

    const assignments = useMemo(() => {
        void refreshKey
        const liveItems = getHomeFunItems()
        if (Array.isArray(liveItems) && liveItems.length > 0) {
            return liveItems.map((item) => ({
                id: item.id,
                assignmentId: item.assignmentId,
                title: item.assignmentTitle,
                assignmentTitle: item.assignmentTitle,
                subject: item.subject || 'General',
                teacher: item.teacherName || 'Subject Teacher',
                assignedDate: item.assignedDate || '—',
                dueDate: item.dueDate || '—',
                description: item.assignmentDescription || 'No description provided.',
                fileName: item.attachment && item.attachment !== '—' ? item.attachment : 'Assignment_Brief.pdf',
                status: getStudentSubmissionStatus(item, activeStudentId),
            }))
        }
        return FALLBACK_ASSIGNMENTS
    }, [activeStudentId, refreshKey])

    const filteredAssignments = useMemo(() => {
        const q = searchQuery.trim().toLowerCase()
        const from = fromDate ? new Date(`${fromDate}T00:00:00`) : null
        const to = toDate ? new Date(`${toDate}T23:59:59`) : null

        return assignments.filter((item) => {
            if (q) {
                const hit =
                    String(item.title || '').toLowerCase().includes(q) ||
                    String(item.subject || '').toLowerCase().includes(q) ||
                    String(item.teacher || '').toLowerCase().includes(q)
                if (!hit) return false
            }
            if (statusFilter && item.status !== statusFilter) return false
            if (from || to) {
                const due = parseFlexibleDate(item.dueDate)
                if (!due) return false
                if (from && due < from) return false
                if (to && due > to) return false
            }
            return true
        })
    }, [assignments, searchQuery, statusFilter, fromDate, toDate])

    const total = filteredAssignments.length
    const pageCount = Math.max(1, Math.ceil(total / pageSize))
    const safePage = Math.min(page, pageCount)
    const pagedRows = useMemo(() => {
        const start = (safePage - 1) * pageSize
        return filteredAssignments.slice(start, start + pageSize)
    }, [filteredAssignments, safePage, pageSize])

    const fromCount = total === 0 ? 0 : (safePage - 1) * pageSize + 1
    const toCount = Math.min(safePage * pageSize, total)

    const handleDownload = (fileName) => {
        toast.success(`Downloading ${fileName}...`)
    }

    const handleResetFilters = () => {
        setSearchQuery('')
        setStatusFilter('')
        setFromDate('')
        setToDate('')
        setPage(1)
    }

    const columns = [
        {
            key: 'title',
            label: 'Assignment',
            render: (row) => (
                <div className='min-w-0'>
                    <p className='font-semibold text-[var(--erp-ink)]'>{row.title}</p>
                    <p className='mt-0.5 line-clamp-1 text-xs text-[var(--erp-muted)]'>{row.description}</p>
                </div>
            ),
        },
        { key: 'subject', label: 'Subject' },
        { key: 'teacher', label: 'Teacher' },
        { key: 'dueDate', label: 'Due Date' },
        {
            key: 'fileName',
            label: 'Brief',
            render: (row) => (
                <button
                    type='button'
                    onClick={() => handleDownload(row.fileName)}
                    className='inline-flex items-center gap-1.5 text-xs font-medium text-[var(--erp-indigo)] hover:underline cursor-pointer'
                >
                    <img src={pdf_icon} alt='' className='size-4 shrink-0' />
                    <span className='max-w-[140px] truncate'>{row.fileName}</span>
                </button>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => <StatusBadge status={row.status} />,
        },
    ]

    return (
        <section className='space-y-4'>
            <PageHeader
                title='Assignments'
                description='Review due dates, download assignment briefs, and submit completed work.'
                context={`${assignments.length} total assignments`}
            />

            <Surface padding='none' className='overflow-hidden'>
                <DataToolbar
                    query={searchQuery}
                    onQueryChange={(val) => {
                        setSearchQuery(val)
                        setPage(1)
                    }}
                    searchLabel='Search assignments'
                    searchPlaceholder='Search title, subject, or teacher...'
                    resultCount={total}
                    onReset={handleResetFilters}
                    filters={(
                        <div className='flex flex-wrap items-end gap-2'>
                            <label className='flex flex-col gap-1 text-xs font-semibold text-[var(--erp-slate)]'>
                                <span>Status</span>
                                <select
                                    value={statusFilter}
                                    onChange={(e) => {
                                        setStatusFilter(e.target.value)
                                        setPage(1)
                                    }}
                                    className='min-h-10 rounded-lg border border-[var(--erp-line-strong)] bg-white px-3 text-sm font-normal text-[var(--erp-ink)]'
                                >
                                    <option value=''>All statuses</option>
                                    <option value='Pending'>Pending</option>
                                    <option value='Submitted'>Submitted</option>
                                    <option value='Late'>Late</option>
                                </select>
                            </label>
                            <label className='flex flex-col gap-1 text-xs font-semibold text-[var(--erp-slate)]'>
                                <span>Due from</span>
                                <input
                                    type='date'
                                    value={fromDate}
                                    onChange={(e) => {
                                        setFromDate(e.target.value)
                                        setPage(1)
                                    }}
                                    className='min-h-10 rounded-lg border border-[var(--erp-line-strong)] bg-white px-3 text-sm font-normal text-[var(--erp-ink)]'
                                />
                            </label>
                            <label className='flex flex-col gap-1 text-xs font-semibold text-[var(--erp-slate)]'>
                                <span>Due to</span>
                                <input
                                    type='date'
                                    value={toDate}
                                    onChange={(e) => {
                                        setToDate(e.target.value)
                                        setPage(1)
                                    }}
                                    className='min-h-10 rounded-lg border border-[var(--erp-line-strong)] bg-white px-3 text-sm font-normal text-[var(--erp-ink)]'
                                />
                            </label>
                        </div>
                    )}
                />

                <DataTable
                    caption='Student assignments'
                    rows={pagedRows}
                    columns={columns}
                    rowKey='id'
                    emptyTitle='No matching assignments'
                    emptyDescription='Try clearing the search or status filters.'
                    renderActions={(row) => (
                        <>
                            <Button
                                variant='secondary'
                                size='sm'
                                onClick={() => setSelectedAssignment(row)}
                            >
                                <Eye size={14} /> View
                            </Button>
                            <Button
                                variant='primary'
                                size='sm'
                                onClick={() => {
                                    setSubmitTarget(row)
                                    setSubmitAssignModal(true)
                                }}
                            >
                                <Upload size={14} /> Submit
                            </Button>
                        </>
                    )}
                />

                <Pagination
                    page={safePage}
                    pageCount={pageCount}
                    pageSize={pageSize}
                    total={total}
                    from={fromCount}
                    to={toCount}
                    onPageChange={setPage}
                    onPageSizeChange={(size) => {
                        setPageSize(size)
                        setPage(1)
                    }}
                />
            </Surface>

            <SubmitAssignModal
                submitAssignModal={submitAssignModal}
                setSubmitAssignModal={setSubmitAssignModal}
                assignment={submitTarget}
                onSubmitted={() => setRefreshKey((k) => k + 1)}
            />

            <Dialog
                open={Boolean(selectedAssignment)}
                onClose={() => setSelectedAssignment(null)}
                title={selectedAssignment?.title || 'Assignment details'}
                description={selectedAssignment ? `${selectedAssignment.subject} · ${selectedAssignment.teacher}` : ''}
                size='md'
                footer={(
                    <>
                        <Button variant='secondary' onClick={() => setSelectedAssignment(null)}>
                            Close
                        </Button>
                        <Button
                            variant='primary'
                            onClick={() => {
                                const target = selectedAssignment
                                setSelectedAssignment(null)
                                setSubmitTarget(target)
                                setSubmitAssignModal(true)
                            }}
                        >
                            Submit Assignment
                        </Button>
                    </>
                )}
            >
                {selectedAssignment && (
                    <div className='space-y-4 text-sm'>
                        <div className='grid grid-cols-2 gap-3 rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)] p-3.5'>
                            <div>
                                <span className='block text-xs text-[var(--erp-muted)]'>Assigned date</span>
                                <span className='font-semibold text-[var(--erp-ink)]'>{selectedAssignment.assignedDate}</span>
                            </div>
                            <div>
                                <span className='block text-xs text-[var(--erp-muted)]'>Due date</span>
                                <span className='font-semibold text-[var(--erp-red)]'>{selectedAssignment.dueDate}</span>
                            </div>
                            <div>
                                <span className='block text-xs text-[var(--erp-muted)]'>Status</span>
                                <div className='mt-1'>
                                    <StatusBadge status={selectedAssignment.status} />
                                </div>
                            </div>
                            <div>
                                <span className='block text-xs text-[var(--erp-muted)]'>Teacher</span>
                                <span className='font-semibold text-[var(--erp-ink)]'>{selectedAssignment.teacher}</span>
                            </div>
                        </div>

                        <div>
                            <span className='mb-1 block text-xs font-semibold text-[var(--erp-slate)]'>
                                Instructions
                            </span>
                            <p className='rounded-xl border border-[var(--erp-line)] bg-white p-3 leading-relaxed text-[var(--erp-slate)]'>
                                {selectedAssignment.description}
                            </p>
                        </div>

                        <div className='flex items-center justify-between gap-3 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF]/70 p-3'>
                            <span className='flex items-center gap-2 text-xs font-medium text-[var(--erp-ink)]'>
                                <FileText size={16} className='text-[var(--erp-indigo)]' />
                                {selectedAssignment.fileName}
                            </span>
                            <Button
                                variant='primary'
                                size='sm'
                                onClick={() => handleDownload(selectedAssignment.fileName)}
                            >
                                <Download size={14} /> Download
                            </Button>
                        </div>
                    </div>
                )}
            </Dialog>
        </section>
    )
}

export default AssignmentList
