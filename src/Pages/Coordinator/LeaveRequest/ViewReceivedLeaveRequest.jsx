import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { ArrowLeft } from 'lucide-react'
import { getReceivedLeaveRequestById, statusBadgeColor } from './leaveRequestData'

const Section = ({ title, children }) => (
    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
        <h2 className='text-xl font-semibold text-[var(--erp-ink)] mb-6'>{title}</h2>
        {children}
    </div>
)

const Field = ({ label, value }) => (
    <div className='flex flex-col gap-y-1'>
        <span className='text-base font-medium text-slate-600'>{label}</span>
        <span className='text-sm text-[var(--erp-ink)] whitespace-pre-wrap wrap-break-word'>{value || '—'}</span>
    </div>
)

const ViewReceivedLeaveRequest = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const request = getReceivedLeaveRequestById(id)
    const [currentStatus, setCurrentStatus] = useState(request?.status || 'Pending')

    const handleDecision = (nextStatus) => {
        setCurrentStatus(nextStatus)
        toast.success(`Leave request ${nextStatus.toLowerCase()} successfully`)
    }

    return (
        <section className='space-y-6'>
            <button type='button' onClick={() => navigate('/coordinator/leave-request/received')} className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'>
                <ArrowLeft size={18} />
                Back to list
            </button>

            {!request ? (
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8 text-center text-[var(--erp-slate)]'>Leave request not found.</div>
            ) : (
                <>
                    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                        <div className='flex flex-wrap items-center gap-3'>
                            <h1 className='text-2xl font-semibold text-[var(--erp-ink)]'>{request.leaveRequestId}</h1>
                            <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap ${statusBadgeColor[currentStatus] || statusBadgeColor.Pending}`}>{currentStatus}</span>
                        </div>
                        <p className='text-sm text-[var(--erp-slate)] mt-2'>
                            <span className='font-medium text-[var(--erp-ink)]'>{request.studentName}</span>
                            {' · '}
                            {request.classSection}
                            {' · '}
                            {request.role}
                        </p>
                    </div>

                    <Section title='Student Information'>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                            <Field label='Student Name' value={request.studentName} />
                            <Field label='Admission Number' value={request.admissionNumber} />
                            <Field label='Class & Section' value={request.classSection} />
                            <Field label='Parent Name' value={request.parentName} />
                            <Field label='Parent Contact' value={request.parentContact} />
                        </div>
                    </Section>

                    <Section title='Leave Request Information'>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                            <Field label='Leave Request ID' value={request.leaveRequestId} />
                            <Field label='Leave Type' value={request.leaveType} />
                            <Field label='From Date' value={request.fromDate} />
                            <Field label='To Date' value={request.toDate} />
                            <Field label='Total Days' value={String(request.totalDays)} />
                            <Field label='Applied Date' value={request.appliedDate} />
                            <Field label='Status' value={currentStatus} />
                            <Field label='Reason' value={request.reason} />
                        </div>
                    </Section>

                    {currentStatus === 'Pending' && (
                        <div className='flex sm:justify-end justify-center gap-x-4'>
                            <button type='button' onClick={() => handleDecision('Rejected')} className='bg-white text-[#DC2626] text-sm px-8 py-2 rounded-md border border-[#DC2626] hover:bg-[#DC2626] hover:text-white transition-colors duration-200 cursor-pointer md:w-auto w-full'>Reject</button>
                            <button type='button' onClick={() => handleDecision('Approved')} className='bg-[#047857] text-white text-sm px-8 py-2 rounded-md border border-[#047857] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'>Approve</button>
                        </div>
                    )}
                </>
            )}
        </section>
    )
}

export default ViewReceivedLeaveRequest
