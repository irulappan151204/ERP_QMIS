import React, { useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import AttachmentsUpload from './Components/AttachmentsUpload'
import { ASSIGNEE_OPTIONS, PRIORITY_OPTIONS, STATUS_OPTIONS } from './taskData'

const inputClass =
    'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'

const selectClass =
    'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full bg-white'

const AddTask = () => {
    const navigate = useNavigate()
    const [assignedDate, setAssignedDate] = useState(new Date())
    const [dueDate, setDueDate] = useState(new Date())
    const [selectedAssignee, setSelectedAssignee] = useState('')

    const handleAssigneeChange = (e) => {
        setSelectedAssignee(e.target.value)
    }

    const handleSave = () => {
        toast.success('Task created successfully')
        navigate('/joint-director-assistant/task-management')
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Add Task</h2>
                <p className='text-sm text-[var(--erp-slate)] mt-1'>Tasks can be assigned only to department managers and the Joint Director Assistant.</p>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="task-id" className='text-sm font-medium text-[var(--erp-ink)]'>Task ID</label>
                        <input type="text" id="task-id" placeholder="e.g. JD-T-007" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="task-title" className='text-sm font-medium text-[var(--erp-ink)]'>Task Title</label>
                        <input type="text" id="task-title" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2 lg:col-span-3'>
                        <label htmlFor="task-description" className='text-sm font-medium text-[var(--erp-ink)]'>Task Description</label>
                        <textarea id="task-description" rows={3} className={`${inputClass} resize-none`} />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="assigned-to" className='text-sm font-medium text-[var(--erp-ink)]'>Assigned To</label>
                        <select
                            id="assigned-to"
                            className={selectClass}
                            value={selectedAssignee}
                            onChange={handleAssigneeChange}
                        >
                            <option value="" disabled>Select assignee</option>
                            {ASSIGNEE_OPTIONS.map((label) => (
                                <option key={label} value={label}>{label}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="priority" className='text-sm font-medium text-[var(--erp-ink)]'>Priority</label>
                        <select id="priority" className={selectClass} defaultValue="">
                            <option value="" disabled>Select priority</option>
                            {PRIORITY_OPTIONS.map((priority) => (
                                <option key={priority} value={priority}>{priority}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2 w-full'>
                        <label className='text-sm font-medium text-[var(--erp-ink)]'>Assigned Date</label>
                        <div className='relative'>
                            <DatePicker
                                selected={assignedDate}
                                onChange={setAssignedDate}
                                dateFormat="dd/MM/yyyy"
                                isClearable
                                className="w-full text-sm text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-3 py-3 pr-10 focus:outline-none"
                            />
                            <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none' />
                        </div>
                    </div>
                    <div className='flex flex-col gap-y-2 w-full'>
                        <label className='text-sm font-medium text-[var(--erp-ink)]'>Due Date</label>
                        <div className='relative'>
                            <DatePicker
                                selected={dueDate}
                                onChange={setDueDate}
                                dateFormat="dd/MM/yyyy"
                                isClearable
                                className="w-full text-sm text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-3 py-3 pr-10 focus:outline-none"
                            />
                            <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none' />
                        </div>
                    </div>
                    <div className='flex flex-col gap-y-2 w-full'>
                        <label htmlFor="status" className='text-sm font-medium text-[var(--erp-ink)]'>Status</label>
                        <select id="status" className={selectClass} defaultValue="">
                            <option value="" disabled>Select status</option>
                            {STATUS_OPTIONS.map((status) => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                    </div>
                    <div className='col-span-full flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-[var(--erp-ink)]'>Upload Document</label>
                        <AttachmentsUpload />
                    </div>
                </div>
            </div>

            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button
                    type='button'
                    onClick={() => navigate('/joint-director-assistant/task-management')}
                    className='bg-white text-[var(--erp-indigo)] text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white hover:border-[var(--erp-indigo)] transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Discard Changes
                </button>
                <button type='button' onClick={handleSave} className='bg-[var(--erp-indigo)] text-white text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'>
                    Save Changes
                </button>
            </div>
        </section>
    )
}

export default AddTask
