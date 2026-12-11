import React from 'react'
import { NavLink } from 'react-router-dom'
import { X, CircleCheck } from 'lucide-react'

const IssueReturnModal = ({ issueReturnModal, setIssueReturnModal, activityType = 'Issue' }) => (
    <>
        {issueReturnModal && (
            <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto'>
                <div className="absolute inset-0 bg-black/40" onClick={() => setIssueReturnModal(false)} />
                <div className="relative z-10 w-full max-w-lg rounded-xl bg-white shadow-lg p-5 py-4 max-h-[90vh] overflow-y-auto">
                    <div className='flex justify-end items-center'>
                        <button type='button' onClick={() => setIssueReturnModal(false)} className='hover:text-red-500 cursor-pointer'><X /></button>
                    </div>
                    <div className='pt-4 text-center'>
                        <div className='flex justify-center items-center mb-4'>
                            <CircleCheck size={70} strokeWidth={1.5} className='text-[#047857]' />
                        </div>
                        <h3 className='text-xl font-bold text-slate-900'>{activityType} Recorded</h3>
                        <p className='text-sm text-slate-600 font-medium mt-1'>
                            The stationery {activityType.toLowerCase()} has been saved successfully.
                        </p>
                        <div className='flex gap-x-4 mt-8'>
                            <button type='button' onClick={() => setIssueReturnModal(false)} className='bg-white text-slate-700 text-sm font-semibold text-center px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 hover:text-slate-900 transition-colors duration-200 cursor-pointer w-full'>Add Another</button>
                            <NavLink to="/stationery-store-manager/issue-returns" className='bg-[var(--erp-indigo)] text-white text-sm font-semibold text-center px-4 py-2.5 rounded-xl border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer w-full flex items-center justify-center'>Back to List</NavLink>
                        </div>
                    </div>
                </div>
            </div>
        )}
    </>
)

export default IssueReturnModal
