import React, { useState } from 'react'
import { Clock, Download, Eye, FileText, X } from 'lucide-react'
import { toast } from 'react-toastify'
import pdf_icon from '../../../../../assets/images/pdf-icon.png'
import { gradeStudentSubmission } from '../../../../Student/StudentDeliverables/studentHomeFunSubmissions'

const statusTypeIsLate = (student, statusType) =>
    statusType === 'late' || Boolean(student.isLate)

const ViewSubmittedAssignmentModal = ({ assignmentView, onClose }) => {
    const [marks, setMarks] = useState('')
    const [grade, setGrade] = useState('A')
    const [feedback, setFeedback] = useState('')
    const [isGraded, setIsGraded] = useState(false)

    if (!assignmentView) return null

    const { record, student } = assignmentView
    const { submission } = student
    const isLate = statusTypeIsLate(student, assignmentView.statusType)

    const handleSaveGrade = (e) => {
        e?.preventDefault()
        gradeStudentSubmission({
            assignmentId: record.assignmentId,
            studentId: student.id,
            grade,
            marks: marks || '90/100',
            feedback: feedback || 'Assignment verified and approved.',
        })
        setIsGraded(true)
        toast.success(`Submission graded successfully (Grade: ${grade})`)
    }

    return (
        <div role='dialog' aria-modal='true' className='fixed inset-0 z-600 flex items-center justify-center p-4 overflow-y-auto'>
            <div className='absolute inset-0 bg-black/50' onClick={onClose} />

            <div className='relative z-10 w-full max-w-xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-xl overflow-hidden'>
                <div className='flex justify-between items-start gap-4 px-5 py-4 border-b border-[var(--erp-line)] bg-linear-to-r from-[#515DEF14] to-white'>
                    <div className='flex items-start gap-3 min-w-0'>
                        <div className='p-2.5 rounded-xl bg-[var(--erp-indigo)]/10 shrink-0'>
                            <FileText className='w-5 h-5 text-[var(--erp-indigo)]' />
                        </div>
                        <div className='min-w-0'>
                            <h2 className='text-lg font-semibold text-[var(--erp-ink)]'>Submitted Assignment</h2>
                            <p className='text-sm text-[var(--erp-slate)] mt-0.5 truncate'>{record.assignmentTitle}</p>
                        </div>
                    </div>
                    <button
                        type='button'
                        onClick={onClose}
                        className='p-1 rounded-lg hover:bg-[var(--erp-canvas)] text-[var(--erp-slate)] hover:text-[#F44336] cursor-pointer shrink-0'
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className='overflow-y-auto flex-1 p-5 space-y-5'>
                    <div className='flex items-center gap-3 p-3 rounded-xl bg-[var(--erp-canvas)] border border-[var(--erp-line)]'>
                        <img
                            src={student.profile}
                            alt={student.name}
                            className='w-12 h-12 rounded-full object-cover ring-2 ring-white shrink-0'
                        />
                        <div className='min-w-0 flex-1'>
                            <p className='font-medium text-[var(--erp-ink)]'>{student.name}</p>
                            <p className='text-xs text-[var(--erp-slate)] mt-0.5'>
                                Roll: {student.rollNumber} · {student.admissionNumber}
                            </p>
                        </div>
                        <span
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
                                isLate ? 'bg-[#F4433633] text-[#F44336]' : 'bg-[#4CAF5033] text-[#047857]'
                            }`}
                        >
                            {isLate ? 'Late Submission' : 'On Time'}
                        </span>
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm'>
                        <div className='flex flex-col gap-y-1'>
                            <span className='text-slate-600'>Assignment ID</span>
                            <span className='text-[var(--erp-ink)] font-medium'>{record.assignmentId}</span>
                        </div>
                        <div className='flex flex-col gap-y-1'>
                            <span className='text-slate-600'>Class & Section</span>
                            <span className='text-[var(--erp-ink)] font-medium'>{record.classSection}</span>
                        </div>
                        <div className='flex flex-col gap-y-1 sm:col-span-2'>
                            <span className='text-slate-600'>Submitted On</span>
                            <span className='text-[var(--erp-ink)] font-medium flex items-center gap-1.5'>
                                <Clock size={14} className='text-slate-600' />
                                {student.submittedAt}
                            </span>
                        </div>
                    </div>

                    <div>
                        <p className='text-sm font-medium text-[var(--erp-ink)] mb-3'>Uploaded Answer</p>
                        <div className='flex flex-col sm:flex-row sm:items-center gap-4 p-4 border border-[var(--erp-line)] rounded-xl bg-white'>
                            <div className='flex items-center gap-3 min-w-0 flex-1'>
                                <img src={pdf_icon} alt='PDF' className='w-10 h-10 shrink-0' />
                                <div className='min-w-0'>
                                    <p className='text-sm font-medium text-[var(--erp-ink)] truncate' title={submission.fileName}>
                                        {submission.fileName}
                                    </p>
                                    <p className='text-xs text-slate-600 mt-0.5'>{submission.fileSize}</p>
                                </div>
                            </div>
                            <div className='flex items-center gap-2 shrink-0'>
                                <button
                                    type='button'
                                    title='View file'
                                    className='inline-flex items-center justify-center size-9 rounded-lg border border-[#515DEF33] bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
                                >
                                    <Eye size={16} />
                                </button>
                                <button
                                    type='button'
                                    title='Download file'
                                    className='inline-flex items-center justify-center size-9 rounded-lg border border-[#515DEF33] bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
                                >
                                    <Download size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {submission.additionalNote && (
                        <div>
                            <p className='text-sm font-medium text-[var(--erp-ink)] mb-2'>Student Note</p>
                            <p className='text-sm text-[var(--erp-slate)] leading-relaxed p-3 rounded-xl bg-[var(--erp-canvas)] border border-[var(--erp-line)]'>
                                {submission.additionalNote}
                            </p>
                        </div>
                    )}

                    <div className='p-4 border border-[#515DEF33] rounded-xl bg-[#515DEF08] space-y-3'>
                        <div className='flex items-center justify-between'>
                            <h4 className='text-sm font-semibold text-[var(--erp-ink)]'>Teacher Evaluation & Grading</h4>
                            {(isGraded || student.grade) && (
                                <span className='px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 text-xs font-semibold'>
                                    Graded ({grade || student.grade})
                                </span>
                            )}
                        </div>
                        <div className='grid grid-cols-2 gap-3'>
                            <div>
                                <label className='text-xs text-[var(--erp-slate)] block mb-1'>Grade</label>
                                <select
                                    value={grade}
                                    onChange={(e) => setGrade(e.target.value)}
                                    className='w-full text-xs border border-[var(--erp-line-strong)] rounded-lg px-2 py-1.5 bg-white'
                                >
                                    <option value="A+">A+ (Outstanding)</option>
                                    <option value="A">A (Excellent)</option>
                                    <option value="B+">B+ (Very Good)</option>
                                    <option value="B">B (Good)</option>
                                    <option value="C">C (Satisfactory)</option>
                                </select>
                            </div>
                            <div>
                                <label className='text-xs text-[var(--erp-slate)] block mb-1'>Marks (e.g. 95/100)</label>
                                <input
                                    type='text'
                                    value={marks}
                                    placeholder='90/100'
                                    onChange={(e) => setMarks(e.target.value)}
                                    className='w-full text-xs border border-[var(--erp-line-strong)] rounded-lg px-2 py-1.5 bg-white'
                                />
                            </div>
                        </div>
                        <div>
                            <label className='text-xs text-[var(--erp-slate)] block mb-1'>Teacher Feedback</label>
                            <input
                                type='text'
                                value={feedback}
                                placeholder='Good explanation and clean work.'
                                onChange={(e) => setFeedback(e.target.value)}
                                className='w-full text-xs border border-[var(--erp-line-strong)] rounded-lg px-2 py-1.5 bg-white'
                            />
                        </div>
                        <button
                            type='button'
                            onClick={handleSaveGrade}
                            className='w-full bg-[var(--erp-indigo)] text-white text-xs font-medium py-2 rounded-lg hover:opacity-90 transition cursor-pointer'
                        >
                            {isGraded ? 'Update Grade & Review' : 'Save Grade & Review'}
                        </button>
                    </div>
                </div>

                <div className='px-5 py-4 border-t border-[var(--erp-line)] bg-[var(--erp-canvas)]'>
                    <button
                        type='button'
                        onClick={onClose}
                        className='w-full bg-[var(--erp-indigo)] text-white text-sm py-2.5 rounded-lg hover:opacity-90 transition-opacity cursor-pointer'
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ViewSubmittedAssignmentModal
