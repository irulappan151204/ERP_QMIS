import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar, EllipsisIcon, ChevronLeft, ChevronRight, Plus, Download } from 'lucide-react'
import Dropdown from '../../../Common/CommonComponents/Dropdown'
import ExportModal from '../../../Common/CommonComponents/ExportModal'
import EditRequestModal from '../../../Common/CommonComponents/EditRequestModal'
import DeleteRequestModal from '../../../Common/CommonComponents/DeleteRequestModal'
import { TASKS, ASSIGNEE_OPTIONS, STATUS_OPTIONS, statusBadgeColor } from './taskData'

const TaskManagement = () => {
    const [fromDate, setFromDate] = useState(new Date())
    const [toDate, setToDate] = useState(new Date())
    const [exportModal, setExportModal] = useState(false)
    const [editRequestModal, setEditRequestModal] = useState(false)
    const [deleteRequestModal, setDeleteRequestModal] = useState(false)
    const [viewTask, setViewTask] = useState(null)

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex justify-between md:items-center sm:items-stretch md:flex-row sm:flex-col flex-col gap-y-4'>
                    <button className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-1.5 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'>Clear Filters</button>
                    <select className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full md:max-w-xs sm:max-w-full'>
                        <option value="">From Beginning</option>
                    </select>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="search" className='text-sm font-medium text-slate-600'>Search</label>
                        <input type="text" id="search" className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="assigned-to-filter" className='text-sm font-medium text-slate-600'>Assigned To</label>
                        <select id="assigned-to-filter" className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value="">All</option>
                            {ASSIGNEE_OPTIONS.map((label) => (
                                <option key={label} value={label}>{label}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="status" className='text-sm font-medium text-slate-600'>Status</label>
                        <select id="status" className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value="">All</option>
                            {STATUS_OPTIONS.map((status) => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>From</label>
                        <div className='relative w-full'>
                            <DatePicker
                                selected={fromDate}
                                onChange={setFromDate}
                                isClearable
                                showMonthYearDropdown
                                scrollableMonthYearDropdown
                                className='w-full text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-2 pr-10 focus:outline-none'
                            />
                            <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none' />
                        </div>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>To</label>
                        <div className='relative'>
                            <DatePicker
                                selected={toDate}
                                onChange={setToDate}
                                isClearable
                                showMonthYearDropdown
                                scrollableMonthYearDropdown
                                className='w-full text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-2 pr-10 focus:outline-none'
                            />
                            <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none' />
                        </div>
                    </div>
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-8'>
                <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Task Management List</h2>
                    <div className='flex gap-x-2'>
                        <NavLink to="/joint-director-assistant/task-management/add-task" className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'>
                            <Plus size={16} />
                            Add Task
                        </NavLink>
                        <button onClick={() => setExportModal(true)} className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'>
                            <Download size={16} />
                            Export
                        </button>
                    </div>
                </div>
                <div className='flex gap-x-2 items-center my-2'>
                    <select className='px-2 py-1.5 bg-white text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl'>
                        <option value="10">10</option>
                        <option value="20">20</option>
                        <option value="30">30</option>
                    </select>
                    <span className='text-sm font-normal text-[var(--erp-indigo)]'>Entries Per Page</span>
                </div>
                <div className="relative overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right tabular-nums">
                        <thead className="text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg">
                            <tr className='rounded-lg'>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg">Task ID</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Task Title</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Task Description</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Assigned To</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Priority</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Assigned Date</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Due Date</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Status</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {TASKS.map((task) => (
                                <tr key={task.taskId} className="border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg">
                                    <td className="px-2 py-4 rounded-s-lg">{task.taskId}</td>
                                    <td className="px-2 py-4">{task.title}</td>
                                    <td className="px-2 py-4 max-w-xs truncate">{task.description}</td>
                                    <td className="px-2 py-4 whitespace-nowrap">{task.assignedTo}</td>
                                    <td className="px-2 py-4">{task.priority}</td>
                                    <td className="px-2 py-4">{task.assignedDate}</td>
                                    <td className="px-2 py-4">{task.dueDate}</td>
                                    <td className="px-2 py-4">
                                        <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${statusBadgeColor[task.status]}`}>
                                            {task.status}
                                        </span>
                                    </td>
                                    <td className="px-2 py-4 text-center rounded-e-lg">
                                        <Dropdown buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}>
                                            <button type="button" onClick={() => setViewTask(task)} className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer">View</button>
                                            <button type="button" onClick={() => setEditRequestModal(true)} className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer">Edit</button>
                                            <button type="button" onClick={() => setDeleteRequestModal(true)} className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer">Delete</button>
                                        </Dropdown>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className='flex justify-between items-center px-4 mt-4'>
                <p className='text-sm font-medium text-[var(--erp-indigo)]'>Showing 1 to {TASKS.length} of {TASKS.length} entries</p>
                <div className="flex justify-center gap-x-2 flex-wrap">
                    <button type="button" className="size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer">
                        <ChevronLeft size={16} />
                    </button>
                    <button type="button" className="size-8 flex justify-center items-center p-2 bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white border border-[#E2E8F0] rounded-full cursor-pointer">
                        1
                    </button>
                    <button type="button" className="size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer">
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />
            <EditRequestModal editRequestModal={editRequestModal} setEditRequestModal={setEditRequestModal} />
            <DeleteRequestModal deleteRequestModal={deleteRequestModal} setDeleteRequestModal={setDeleteRequestModal} />

            {/* View Task Details Modal */}
            {viewTask && (
                <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto'>
                    <div className='bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl'>
                        <div className='flex items-center justify-between pb-3 border-b mb-4'>
                            <h3 className='text-lg font-bold text-gray-900'>{viewTask.title}</h3>
                            <button type='button' onClick={() => setViewTask(null)} className='text-gray-400 hover:text-gray-600'>×</button>
                        </div>
                        <div className='space-y-3 text-sm'>
                            <div className='grid grid-cols-2 gap-3 p-3 bg-gray-50 rounded-xl'>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Task ID</span>
                                    <span className='font-semibold text-gray-900'>{viewTask.taskId}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Priority</span>
                                    <span className='font-semibold text-amber-600'>{viewTask.priority}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Assigned Date</span>
                                    <span className='font-medium text-gray-700'>{viewTask.assignedDate}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Due Date</span>
                                    <span className='font-medium text-red-600'>{viewTask.dueDate}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Assigned To</span>
                                    <span className='font-medium text-gray-800'>{viewTask.assignedTo}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Status</span>
                                    <span className='font-semibold text-[var(--erp-indigo)]'>{viewTask.status}</span>
                                </div>
                            </div>
                            <div>
                                <span className='text-xs text-gray-500 font-semibold block mb-1'>Task Description</span>
                                <p className='text-gray-700 p-3 bg-gray-50 rounded-xl leading-relaxed'>{viewTask.description}</p>
                            </div>
                        </div>
                        <div className='flex justify-end mt-4 pt-3 border-t'>
                            <button type='button' onClick={() => setViewTask(null)} className='px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200'>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default TaskManagement
