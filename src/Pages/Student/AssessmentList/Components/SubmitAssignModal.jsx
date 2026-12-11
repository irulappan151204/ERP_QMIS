import React, { useState } from 'react'
import { X, MessageCircleCheck, Eye, Download } from 'lucide-react'
import { toast } from 'react-toastify'
import ProofUpload from './ProofUpload'
import { saveStudentSubmission } from '../../StudentDeliverables/studentHomeFunSubmissions'

const SubmitAssignModal = ({ submitAssignModal, setSubmitAssignModal, assignment = null, onSubmitted = null }) => {
    const [additionalNote, setAdditionalNote] = useState('')

    const handleSubmit = (e) => {
        e?.preventDefault()
        const assignmentId = assignment?.assignmentId || assignment?.id || 'HF-1001'
        const assignmentTitle = assignment?.assignmentTitle || assignment?.title || 'Algebra Homework'
        const dueDate = assignment?.dueDate || '10-08-2025'

        saveStudentSubmission({
            assignmentId,
            assignmentTitle,
            fileName: 'Maths-Assignment.pdf',
            fileSize: '851 KB',
            additionalNote: additionalNote || 'Submitted as per assignment guidelines.',
            dueDate,
        })

        toast.success('Assignment submitted successfully for review')
        setSubmitAssignModal(false)
        if (typeof onSubmitted === 'function') {
            onSubmitted({ assignmentId, assignmentTitle })
        }
    }

    return (
        <div>
            {submitAssignModal && (
                <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center overflow-y-auto'>
                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={() => setSubmitAssignModal(false)}
                    />

                    <div className="relative z-10 w-full max-w-3xl rounded-xl bg-white shadow-lg p-5 py-4">
                        <div className='flex justify-end items-center'>
                            <button onClick={() => setSubmitAssignModal(false)} className='hover:text-red-500 cursor-pointer'>
                                <X />
                            </button>
                        </div>
                        <div className=''>
                            <h3 className='text-2xl font-medium text-[#343338]'>Submit Assignment</h3>
                            <p className='text-base text-[var(--erp-indigo)] font-medium mt-4 flex items-center gap-x-2'>
                                <MessageCircleCheck size={24} className='text-[var(--erp-indigo)]' />
                                Upload your completed assignment file and click on submit button.
                            </p>

                            <div className='mt-6 flex flex-col gap-y-2'>
                                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Upload Your Answer ( Documents / Image ):</label>
                                <ProofUpload />
                            </div>

                            <div className='mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm p-4 border border-[#c9c7ce] rounded-lg'>
                                <div className='flex flex-col gap-y-2'>
                                    <span className='text-[var(--erp-slate)]'>File Name</span>
                                    <span>Maths-Assignment</span>
                                </div>
                                <div className='flex flex-col gap-y-2'>
                                    <span className='text-[var(--erp-slate)]'>Size</span>
                                    <span>851 Kb</span>
                                </div>
                                <div className='flex flex-col gap-y-2'>
                                    <span className='text-[var(--erp-slate)]'>Date</span>
                                    <span>Updated: 15-sep-2025</span>
                                </div>
                                <div className='flex flex-col gap-y-2'>
                                    <span className='text-[var(--erp-slate)]'>Actions</span>
                                    <span className='flex items-center gap-x-6'>
                                        <button
                                            type='button'
                                            onClick={() => toast.info('Previewing Maths-Assignment')}
                                            className='cursor-pointer text-slate-600 hover:text-[var(--erp-indigo)]'
                                            title='Preview'
                                        >
                                            <Eye size={16} />
                                        </button>
                                        <button
                                            type='button'
                                            onClick={() => toast.info('Downloading Maths-Assignment')}
                                            className='cursor-pointer text-slate-600 hover:text-[var(--erp-indigo)]'
                                            title='Download'
                                        >
                                            <Download size={16} />
                                        </button>
                                        <button
                                            type='button'
                                            onClick={() => toast.info('Removed uploaded assignment file')}
                                            className='cursor-pointer text-slate-600 hover:text-red-500'
                                            title='Remove'
                                        >
                                            <X size={16} />
                                        </button>
                                    </span>
                                </div>
                            </div>

                            <div className='mt-6 flex flex-col gap-y-2'>
                                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Additional Note (Optional):</label>
                                <textarea
                                    rows={4}
                                    value={additionalNote}
                                    onChange={(e) => setAdditionalNote(e.target.value)}
                                    className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'
                                    placeholder='Write any additional notes for your teacher'
                                />
                            </div>

                            <div className='flex gap-x-4 mt-6'>
                                <button
                                    type='button'
                                    onClick={() => setSubmitAssignModal(false)}
                                    className='bg-white text-slate-700 text-sm font-semibold text-center px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 hover:text-slate-900 transition-colors duration-200 cursor-pointer w-full'
                                >
                                    Cancel
                                </button>
                                <button
                                    type='button'
                                    onClick={handleSubmit}
                                    className='bg-[var(--erp-indigo)] text-white text-sm text-center px-4 py-2.5 rounded-xl border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer w-full'
                                >
                                    Submit
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default SubmitAssignModal