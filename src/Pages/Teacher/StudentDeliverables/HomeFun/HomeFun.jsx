import React, { useEffect, useMemo, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar, Download, Eye, Plus } from 'lucide-react'
import ExportModal from '../../../../Common/CommonComponents/ExportModal'
import pdf_icon from '../../../../assets/images/pdf-icon.png'
import noAssign from '../../../../assets/images/no-assign.png'
import {
    Button,
    DataTable,
    DataToolbar,
    PageHeader,
    Pagination,
    StatusBadge,
    Surface,
} from '../../../../Common/ui'
import {
    DEFAULT_ROUTE_BASE,
    DELIVERABLE_TYPES,
    filterHomeFunItems,
    getHomeFunItems,
    getRecordAssessmentType,
    formatTotalSubmissions,
    SUBJECTS,
    CLASSES,
    SECTIONS,
    ASSIGNMENT_STATUSES,
} from './homeFunData'
import {
    getStudentSubmissionStatus,
} from '../../../Student/StudentDeliverables/studentHomeFunSubmissions'
import { useActiveStudent } from '../../../../context/ActiveStudentContext'

const emptyFilters = {
    search: '',
    type: '',
    subject: '',
    className: '',
    section: '',
    status: '',
    fromDate: null,
    toDate: null,
}

const HomeFunEmpty = ({ routeBase, viewMode }) => {
    const isStudent = viewMode === 'student'

    return (
        <Surface className='flex min-h-[420px] items-center justify-center p-8 sm:p-12'>
            <div className='mx-auto flex max-w-md flex-col items-center text-center'>
                <img src={noAssign} alt='No deliverables found' className='h-56 w-56 object-contain' />
                <h2 className='mt-6 text-xl font-semibold text-[var(--erp-ink)] sm:text-2xl'>
                    No assignments or homework found
                </h2>
                <p className='mt-2 text-sm text-[var(--erp-slate)]'>
                    {isStudent
                        ? 'There are no assignments or homework available for you at the moment.'
                        : "It looks like you haven't added any assignment or homework yet."}
                </p>
                {!isStudent && (
                    <NavLink
                        to={`${routeBase}/add`}
                        className='mt-6 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[var(--erp-indigo)] px-5 py-2 text-sm font-semibold text-white hover:bg-[var(--erp-indigo-strong)] transition-colors'
                    >
                        <Plus size={16} />
                        Add Assignment / Homework
                    </NavLink>
                )}
            </div>
        </Surface>
    )
}

const HomeFunList = ({ items, routeBase, viewMode }) => {
    const isStudent = viewMode === 'student'
    const { activeStudentId } = useActiveStudent()
    const [filters, setFilters] = useState(emptyFilters)
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [exportModal, setExportModal] = useState(false)

    const filteredItems = useMemo(() => filterHomeFunItems(items, filters), [items, filters])
    const showTotalMarks = filters.type !== 'Homework'

    const total = filteredItems.length
    const pageCount = Math.max(1, Math.ceil(total / pageSize))
    const safePage = Math.min(page, pageCount)
    const pagedRows = useMemo(() => {
        const start = (safePage - 1) * pageSize
        return filteredItems.slice(start, start + pageSize)
    }, [filteredItems, safePage, pageSize])

    const fromCount = total === 0 ? 0 : (safePage - 1) * pageSize + 1
    const toCount = Math.min(safePage * pageSize, total)

    const updateFilter = (key, value) => {
        setFilters((current) => ({ ...current, [key]: value }))
        setPage(1)
    }

    const clearFilters = () => {
        setFilters(emptyFilters)
        setPage(1)
    }

    const columns = useMemo(() => {
        const base = [
            {
                key: 'assignmentId',
                label: 'ID',
                render: (row) => (
                    <span className='font-mono text-xs font-semibold text-[var(--erp-ink)]'>
                        {row.assignmentId}
                    </span>
                ),
            },
            {
                key: 'assignmentType',
                label: 'Type',
                render: (row) => <StatusBadge status={getRecordAssessmentType(row)} />,
            },
            {
                key: 'assignmentTitle',
                label: 'Title & Description',
                render: (row) => (
                    <div className='min-w-[180px] max-w-xs'>
                        <p className='font-semibold text-[var(--erp-ink)]'>{row.assignmentTitle}</p>
                        <p className='mt-0.5 line-clamp-1 text-xs text-[var(--erp-muted)]'>
                            {row.assignmentDescription}
                        </p>
                    </div>
                ),
            },
            { key: 'subject', label: 'Subject' },
            {
                key: 'classSection',
                label: 'Class',
                render: (row) => `${row.className} · Sec ${row.section}`,
            },
        ]

        if (showTotalMarks) {
            base.push({
                key: 'totalMarks',
                label: 'Marks',
                render: (row) => (getRecordAssessmentType(row) === 'Homework' ? '—' : (row.totalMarks || '—')),
            })
        }

        base.push(
            {
                key: 'attachment',
                label: 'Attachment',
                render: (row) =>
                    row.attachment && row.attachment !== '—' ? (
                        <span className='inline-flex items-center gap-1.5 text-xs font-medium text-[var(--erp-indigo)]'>
                            <img src={pdf_icon} alt='' className='size-4 shrink-0' />
                            <span className='max-w-[120px] truncate' title={row.attachment}>
                                {row.attachment}
                            </span>
                        </span>
                    ) : (
                        '—'
                    ),
            },
            { key: 'dueDate', label: 'Due Date' },
            { key: 'assignedDate', label: 'Assigned' },
            {
                key: 'status',
                label: isStudent ? 'My Status' : 'Submissions',
                render: (row) =>
                    isStudent ? (
                        <StatusBadge status={getStudentSubmissionStatus(row, activeStudentId)} />
                    ) : (
                        <span className='font-medium text-[var(--erp-ink)]'>{formatTotalSubmissions(row)}</span>
                    ),
            },
        )

        return base
    }, [showTotalMarks, isStudent, activeStudentId])

    return (
        <>
            <PageHeader
                title='Home Fun & Assignments'
                description={
                    isStudent
                        ? 'View assigned homework, due dates, and submission status.'
                        : 'Publish, filter, and review homework and assignment deliverables.'
                }
                context={`${items.length} total items`}
                actions={!isStudent && (
                    <>
                        <Button variant='secondary' onClick={() => setExportModal(true)}>
                            <Download size={15} /> Export
                        </Button>
                        <NavLink
                            to={`${routeBase}/add`}
                            className='inline-flex min-h-10 items-center gap-2 rounded-lg bg-[var(--erp-indigo)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--erp-indigo-strong)] transition-colors'
                        >
                            <Plus size={15} /> Add Assignment / Homework
                        </NavLink>
                    </>
                )}
            />

            <Surface padding='none' className='overflow-hidden'>
                <DataToolbar
                    query={filters.search}
                    onQueryChange={(val) => updateFilter('search', val)}
                    searchLabel='Search assignments and homework'
                    searchPlaceholder='Search ID or title...'
                    resultCount={total}
                    onReset={clearFilters}
                    filters={(
                        <div className='flex flex-wrap items-end gap-2'>
                            <label className='flex flex-col gap-1 text-xs font-semibold text-[var(--erp-slate)]'>
                                <span>Type</span>
                                <select
                                    id='type-filter'
                                    value={filters.type}
                                    onChange={(e) => updateFilter('type', e.target.value)}
                                    className='min-h-10 rounded-lg border border-[var(--erp-line-strong)] bg-white px-2.5 text-sm font-normal text-[var(--erp-ink)]'
                                >
                                    <option value=''>All types</option>
                                    {DELIVERABLE_TYPES.map((type) => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </label>
                            <label className='flex flex-col gap-1 text-xs font-semibold text-[var(--erp-slate)]'>
                                <span>Subject</span>
                                <select
                                    id='subject-filter'
                                    value={filters.subject}
                                    onChange={(e) => updateFilter('subject', e.target.value)}
                                    className='min-h-10 rounded-lg border border-[var(--erp-line-strong)] bg-white px-2.5 text-sm font-normal text-[var(--erp-ink)]'
                                >
                                    <option value=''>All subjects</option>
                                    {SUBJECTS.map((subject) => (
                                        <option key={subject} value={subject}>{subject}</option>
                                    ))}
                                </select>
                            </label>
                            <label className='flex flex-col gap-1 text-xs font-semibold text-[var(--erp-slate)]'>
                                <span>Class</span>
                                <select
                                    id='class-filter'
                                    value={filters.className}
                                    onChange={(e) => updateFilter('className', e.target.value)}
                                    className='min-h-10 rounded-lg border border-[var(--erp-line-strong)] bg-white px-2.5 text-sm font-normal text-[var(--erp-ink)]'
                                >
                                    <option value=''>All classes</option>
                                    {CLASSES.map((item) => (
                                        <option key={item} value={item}>Class {item}</option>
                                    ))}
                                </select>
                            </label>
                            <label className='flex flex-col gap-1 text-xs font-semibold text-[var(--erp-slate)]'>
                                <span>Section</span>
                                <select
                                    id='section-filter'
                                    value={filters.section}
                                    onChange={(e) => updateFilter('section', e.target.value)}
                                    className='min-h-10 rounded-lg border border-[var(--erp-line-strong)] bg-white px-2.5 text-sm font-normal text-[var(--erp-ink)]'
                                >
                                    <option value=''>All</option>
                                    {SECTIONS.map((item) => (
                                        <option key={item} value={item}>Sec {item}</option>
                                    ))}
                                </select>
                            </label>
                            <label className='flex flex-col gap-1 text-xs font-semibold text-[var(--erp-slate)]'>
                                <span>Status</span>
                                <select
                                    id='status-filter'
                                    value={filters.status}
                                    onChange={(e) => updateFilter('status', e.target.value)}
                                    className='min-h-10 rounded-lg border border-[var(--erp-line-strong)] bg-white px-2.5 text-sm font-normal text-[var(--erp-ink)]'
                                >
                                    <option value=''>All</option>
                                    {ASSIGNMENT_STATUSES.map((status) => (
                                        <option key={status} value={status}>{status}</option>
                                    ))}
                                </select>
                            </label>
                            <div className='flex flex-col gap-1 text-xs font-semibold text-[var(--erp-slate)]'>
                                <span>From</span>
                                <div className='relative w-36'>
                                    <DatePicker
                                        selected={filters.fromDate}
                                        onChange={(date) => updateFilter('fromDate', date)}
                                        isClearable
                                        showMonthYearDropdown
                                        scrollableMonthYearDropdown
                                        placeholderText='Start date'
                                        className='min-h-10 w-full rounded-lg border border-[var(--erp-line-strong)] bg-white px-2.5 pr-8 text-sm font-normal text-[var(--erp-ink)]'
                                    />
                                    <Calendar size={14} className='pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--erp-muted)]' />
                                </div>
                            </div>
                            <div className='flex flex-col gap-1 text-xs font-semibold text-[var(--erp-slate)]'>
                                <span>To</span>
                                <div className='relative w-36'>
                                    <DatePicker
                                        selected={filters.toDate}
                                        onChange={(date) => updateFilter('toDate', date)}
                                        isClearable
                                        showMonthYearDropdown
                                        scrollableMonthYearDropdown
                                        placeholderText='End date'
                                        className='min-h-10 w-full rounded-lg border border-[var(--erp-line-strong)] bg-white px-2.5 pr-8 text-sm font-normal text-[var(--erp-ink)]'
                                    />
                                    <Calendar size={14} className='pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--erp-muted)]' />
                                </div>
                            </div>
                        </div>
                    )}
                />

                <DataTable
                    caption='Home Fun and assignments'
                    rows={pagedRows}
                    columns={columns}
                    rowKey='id'
                    emptyTitle='No records match the selected filters'
                    emptyDescription='Reset filters to view all assignments and homework.'
                    renderActions={(row) => (
                        <NavLink
                            to={`${routeBase}/view/${row.id}`}
                            className='inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[var(--erp-line-strong)] bg-white px-3 text-xs font-semibold text-[var(--erp-ink)] hover:border-[var(--erp-indigo)] hover:text-[var(--erp-indigo)] transition-colors'
                        >
                            <Eye size={13} /> View
                        </NavLink>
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

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />
        </>
    )
}

const HomeFun = ({ routeBase = DEFAULT_ROUTE_BASE, viewMode = 'teacher' }) => {
    const location = useLocation()
    const [items, setItems] = useState(() => getHomeFunItems())

    useEffect(() => {
        setItems(getHomeFunItems())
    }, [location.pathname])

    return (
        <section className='space-y-4'>
            {items.length === 0 ? (
                <HomeFunEmpty routeBase={routeBase} viewMode={viewMode} />
            ) : (
                <HomeFunList items={items} routeBase={routeBase} viewMode={viewMode} />
            )}
        </section>
    )
}

export default HomeFun
