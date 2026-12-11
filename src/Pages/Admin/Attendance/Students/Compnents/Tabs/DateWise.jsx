import React, { useState } from 'react'
import { Download } from 'lucide-react'
import ExportModal from '../../../../../../Common/CommonComponents/ExportModal';

const DateWise = () => {

    const [exportModal, setExportModal] = useState(false)

    return (
        <div>
            <h2 className='text-xl font-medium text-[var(--erp-ink)] mb-4'>Date Wise Attendance</h2>
            <div className='flex justify-between sm:items-center items-stretch sm:flex-row flex-col gap-y-2 mb-4'>
                <div className='flex gap-x-2 items-center my-2'>
                    <select name="" id="" className='px-2 py-1.5 bg-white text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl'>
                        <option value="10">10</option>
                        <option value="20">20</option>
                        <option value="30">30</option>
                        <option value="40">40</option>
                        <option value="50">50</option>
                    </select>
                    <span className='text-sm font-normal text-[var(--erp-indigo)]'>Entries Per Page</span>
                </div>
                <button onClick={() => setExportModal(true)} className='bg-[var(--erp-indigo)] text-white text-center text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex justify-center items-center gap-x-2 sm:w-fit w-full'>
                    <Download size={16} />
                    Export
                </button>
            </div>

            <div>
                <div className="relative overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right tabular-nums">
                        <thead className="text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg">
                            <tr className='rounded-lg'>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg">Admission Number</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Student Name</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Class</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Section</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Leave Days</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg">Percentage</th>
                            </tr>
                        </thead>

                        <tbody>
                            {Array.from({ length: 8 }).map((_, index) => (
                                <tr key={index} className="border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg">
                                    <td className="px-2 py-4 rounded-s-lg">ADM-NO1845</td>
                                    <td className="px-2 py-4">Sandy</td>
                                    <td className="px-2 py-4">10th</td>
                                    <td className="px-2 py-4">A</td>
                                    <td className="px-2 py-4">4</td>
                                    <td className="px-2 py-4 rounded-e-lg">
                                        82%
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />
        </div>
    )
}

export default DateWise