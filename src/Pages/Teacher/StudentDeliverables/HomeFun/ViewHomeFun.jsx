import React, { useRef, useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Eye, FileUp, Upload } from 'lucide-react'
import pdf_icon from '../../../../assets/images/pdf-icon.png'
import SubmissionStudentsModal from './Components/SubmissionStudentsModal'
import {
    DEFAULT_ROUTE_BASE,
    getHomeFunItemById,
    getHomeFunSubmissionRecord,
    getRecordAssessmentType,
    statusBadgeColor,
    typeBadgeColor,
} from './homeFunData'
import {
    getStudentSubmission,
    saveStudentSubmission,
} from '../../../Student/StudentDeliverables/studentHomeFunSubmissions'
import { useActiveStudent } from '../../../../context/ActiveStudentContext'

const Section = ({ title, children }) => (
    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
        <h2 className='text-xl font-semibold text-[var(--erp-ink)] mb-6'>{title}</h2>
        {children}
    </div>
)

const Field = ({ label, value }) => (
    <div className='flex flex-col gap-y-1'>
        <span className='text-base font-medium text-slate-600'>{label}</span>
        <span className='text-sm text-[var(--erp-ink)] whitespace-pre-wrap wrap-break-word'>
            {value || '—'}
        </span>
    </div>
)

const SubmissionStatButton = ({ label, count, colorClass, statusType, record, onView }) => {
    const canView = count > 0

    return (
        <div className='flex flex-col gap-y-2 p-4 rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)]'>
            <span className='text-sm font-medium text-slate-600'>{label}</span>
            <div className='flex items-center justify-between gap-3'>
                <span className={`text-2xl font-semibold ${colorClass}`}>{count}</span>
                <button
                    type='button'
                    title={canView ? 'View students' : 'No students to show'}
                    disabled={!canView}
                    onClick={() => canView && onView(record, statusType)}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors duration-200 shrink-0 ${
                        canView
                            ? 'border-[#515DEF33] bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white hover:border-[var(--erp-indigo)] cursor-pointer'
                            : 'border-[#E2E8F0] bg-white text-[#C4C4C4] cursor-not-allowed'
                    }`}
                >
                    <Eye size={16} />
                    View
                </button>
            </div>
        </div>
    )
}

const StudentSubmissionSection = ({ record }) => {
    const { activeStudentId } = useActiveStudent()
    const [submission, setSubmission] = useState(() =>
        getStudentSubmission(record.assignmentId, record.assignmentTitle, activeStudentId),
    )
    const [note, setNote] = useState('')
    const [fileData, setFileData] = useState(null)
    const [submitting, setSubmitting] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')
    const inputRef = useRef(null)

    useEffect(() => {
        setSubmission(getStudentSubmission(record.assignmentId, record.assignmentTitle, activeStudentId))
        setNote('')
        setFileData(null)
        setSuccessMessage('')
    }, [record.assignmentId, record.assignmentTitle, activeStudentId])

    const formatSize = (bytes) => {
        if (bytes < 1024) return `${bytes} B`
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    }

    const handleFile = (file) => {
        if (!file) return

        const supported = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
        if (!supported.includes(file.type)) {
            toast.warn('Unsupported format. Please upload PDF, JPG, or PNG.')
            return
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error('File size exceeds 5MB limit.')
            return
        }

        setFileData({
            name: file.name,
            size: formatSize(file.size),
        })
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        if (!fileData) {
            toast.warn('Please upload your assignment file before submitting.')
            return
        }

        setSubmitting(true)
        const saved = saveStudentSubmission({
            assignmentId: record.assignmentId,
            assignmentTitle: record.assignmentTitle,
            fileName: fileData.name,
            fileSize: fileData.size,
            additionalNote: note.trim(),
            dueDate: record.dueDate,
        }, activeStudentId)
        setSubmission(saved)
        setSuccessMessage('Your assignment has been submitted successfully.')
        setSubmitting(false)
    }

    if (submission) {
        return (
            <Section title='My Submission'>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                    <Field label='Submitted On' value={submission.submittedAt} />
                    <div className='flex flex-col gap-y-1'>
                        <span className='text-base font-medium text-slate-600'>Status</span>
                        <span className={`inline-flex w-fit px-2 py-1 rounded-lg text-xs font-semibold ${submission.isLate ? 'bg-[#F4433633] text-[#F44336]' : 'bg-[#4CAF5033] text-[#047857]'}`}>
                            {submission.isLate ? 'Late Submission' : 'Submitted'}
                        </span>
                    </div>
                    <div className='flex flex-col gap-y-1'>
                        <span className='text-base font-medium text-slate-600'>Uploaded File</span>
                        <span className='flex items-center gap-x-2 text-sm text-[var(--erp-indigo)]'>
                            <img src={pdf_icon} alt='attachment' className='w-6 h-6' />
                            {submission.fileName}
                            {submission.fileSize ? ` (${submission.fileSize})` : ''}
                        </span>
                    </div>
                    <div className='lg:col-span-3'>
                        <Field label='Additional Note' value={submission.additionalNote || '—'} />
                    </div>
                </div>
            </Section>
        )
    }

    return (
        <Section title='Submit Assignment'>
            {successMessage && (
                <p className='mb-4 text-sm font-medium text-[#047857]'>{successMessage}</p>
            )}
            <form onSubmit={handleSubmit} className='space-y-6'>
                <div className='flex flex-col gap-y-2'>
                    <label htmlFor='submission-note' className='text-sm font-medium text-slate-600'>
                        Additional Note
                    </label>
                    <textarea
                        id='submission-note'
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        placeholder='Add any notes for your teacher (optional)'
                        className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-3 py-3 w-full min-h-[100px] resize-y'
                    />
                </div>

                <div className='flex flex-col gap-y-2'>
                    <span className='text-base font-medium text-slate-600'>Upload Your Answer</span>
                    <div
                        onClick={() => !fileData && inputRef.current?.click()}
                        className={`relative flex flex-col items-center justify-center w-full min-h-[140px] rounded-xl border-2 border-dashed transition-colors duration-200 ${fileData ? 'cursor-default border-[var(--erp-line)] bg-white' : 'cursor-pointer border-[var(--erp-line)] bg-white hover:border-[var(--erp-indigo)] hover:bg-[#EEF2FF]'}`}
                    >
                        <input
                            ref={inputRef}
                            type='file'
                            accept='.pdf,.jpg,.jpeg,.png'
                            className='hidden'
                            onChange={(event) => handleFile(event.target.files?.[0])}
                        />
                        {fileData ? (
                            <div className='flex flex-col items-center gap-2 py-6'>
                                <div className='w-14 h-14 rounded-full bg-[var(--erp-canvas)] flex items-center justify-center'>
                                    <Upload size={24} className='text-[var(--erp-indigo)]' />
                                </div>
                                <span className='text-sm font-semibold text-[var(--erp-ink)]'>{fileData.name}</span>
                                <span className='text-xs text-[var(--erp-slate)]'>{fileData.size}</span>
                                <button
                                    type='button'
                                    onClick={(event) => {
                                        event.stopPropagation()
                                        setFileData(null)
                                        if (inputRef.current) inputRef.current.value = ''
                                    }}
                                    className='text-sm text-[var(--erp-indigo)] hover:underline cursor-pointer'
                                >
                                    Remove file
                                </button>
                            </div>
                        ) : (
                            <div className='flex flex-col items-center gap-2 py-8 px-4'>
                                <div className='w-12 h-12 rounded-full border border-[var(--erp-line)] bg-white shadow-sm flex items-center justify-center'>
                                    <FileUp className='w-6 h-6 text-[var(--erp-indigo)]' />
                                </div>
                                <p className='text-sm text-[var(--erp-slate)] text-center'>
                                    <span className='text-[var(--erp-indigo)] font-medium'>Click to Upload</span>
                                    {' '}or drag and drop
                                </p>
                                <p className='text-xs text-[var(--erp-slate)] text-center'>
                                    Supported formats: PDF, JPG, PNG — up to 5 MB
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <div className='flex justify-end'>
                    <button
                        type='submit'
                        disabled={submitting}
                        className='bg-[var(--erp-indigo)] text-white text-sm px-8 py-2.5 rounded-xl border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer disabled:opacity-60'
                    >
                        {submitting ? 'Submitting...' : 'Submit Assignment'}
                    </button>
                </div>
            </form>
        </Section>
    )
}

const ViewHomeFun = ({ routeBase = DEFAULT_ROUTE_BASE, viewMode = 'teacher' }) => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [studentsModal, setStudentsModal] = useState(null)
    const isStudent = viewMode === 'student'

    const record = getHomeFunItemById(id)
    const submissionRecord = record ? getHomeFunSubmissionRecord(record) : null
    const assessmentType = record ? getRecordAssessmentType(record) : ''
    const isHomework = assessmentType === 'Homework'

    const openStudentsModal = (item, statusType) => {
        setStudentsModal({ record: item, statusType })
    }

    const showTeacherSubmissions = !isStudent && submissionRecord

    return (
        <section className='space-y-6'>
            <div className='flex flex-wrap items-center gap-3'>
                <button
                    type='button'
                    onClick={() => navigate(routeBase)}
                    className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
                >
                    <ArrowLeft size={18} />
                    Back to list
                </button>
            </div>

            {!record || (!isStudent && !submissionRecord) ? (
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8 text-center text-[var(--erp-slate)]'>
                    Record not found or could not be loaded.
                </div>
            ) : (
                <>
                    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                        <div className='flex flex-wrap items-center gap-3'>
                            <h1 className='text-2xl font-semibold text-[var(--erp-ink)]'>{record.assignmentId}</h1>
                            <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${typeBadgeColor[assessmentType] ?? 'bg-[var(--erp-canvas)] text-[var(--erp-slate)]'}`}>
                                {assessmentType}
                            </span>
                            <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${statusBadgeColor[record.status]}`}>
                                {record.status}
                            </span>
                        </div>
                        <p className='text-sm text-[var(--erp-slate)] mt-2'>
                            <span className='font-medium text-[var(--erp-ink)]'>{record.assignmentTitle}</span>
                            {' · '}
                            <span>{record.subject}</span>
                            {' · '}
                            <span>Class {record.className}-{record.section}</span>
                        </p>
                    </div>

                    <Section title={isHomework ? 'Homework Information' : 'Assignment Information'}>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                            <Field label='Assessment Type' value={assessmentType} />
                            <Field label='Class' value={record.className} />
                            <Field label='Section' value={record.section} />
                            <Field label='Subject' value={record.subject} />
                            <Field
                                label={isHomework ? 'Homework Title' : 'Assignment Title'}
                                value={record.assignmentTitle}
                            />
                            <Field
                                label={isHomework ? 'Homework Description' : 'Assignment Description'}
                                value={record.assignmentDescription}
                            />
                            {!isHomework && <Field label='Total Marks' value={record.totalMarks} />}
                            <Field label='Assigned Date' value={record.assignedDate} />
                            <Field label='Due Date' value={record.dueDate} />
                            <div className='flex flex-col gap-y-1'>
                                <span className='text-base font-medium text-slate-600'>Upload Document</span>
                                {record.attachment && record.attachment !== '—' ? (
                                    <span className='flex items-center gap-x-2'>
                                        <img src={pdf_icon} alt='attachment' className='w-6 h-6' />
                                        <span className='text-sm text-[var(--erp-indigo)]'>{record.attachment}</span>
                                    </span>
                                ) : (
                                    <span className='text-sm text-[var(--erp-ink)]'>—</span>
                                )}
                            </div>
                        </div>
                    </Section>

                    {isStudent && <StudentSubmissionSection record={record} />}

                    {showTeacherSubmissions && (
                        <Section title='Student Submissions'>
                            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
                                <div className='flex flex-col gap-y-2 p-4 rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)]'>
                                    <span className='text-sm font-medium text-slate-600'>Total Students</span>
                                    <span className='text-2xl font-semibold text-[var(--erp-ink)]'>{submissionRecord.totalStudents}</span>
                                </div>
                                <SubmissionStatButton
                                    label='Submitted Students'
                                    count={submissionRecord.submittedStudents}
                                    colorClass='text-[#047857]'
                                    statusType='submitted'
                                    record={submissionRecord}
                                    onView={openStudentsModal}
                                />
                                <SubmissionStatButton
                                    label='Pending Students'
                                    count={submissionRecord.pendingStudents}
                                    colorClass={submissionRecord.pendingStudents > 0 ? 'text-[#FF9800]' : 'text-[var(--erp-slate)]'}
                                    statusType='pending'
                                    record={submissionRecord}
                                    onView={openStudentsModal}
                                />
                                <SubmissionStatButton
                                    label='Late Submissions'
                                    count={submissionRecord.lateSubmissions}
                                    colorClass={submissionRecord.lateSubmissions > 0 ? 'text-[#F44336]' : 'text-[var(--erp-slate)]'}
                                    statusType='late'
                                    record={submissionRecord}
                                    onView={openStudentsModal}
                                />
                            </div>
                        </Section>
                    )}
                </>
            )}

            <SubmissionStudentsModal modalState={studentsModal} onClose={() => setStudentsModal(null)} />
        </section>
    )
}

export default ViewHomeFun
