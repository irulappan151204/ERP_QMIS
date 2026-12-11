import React, { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Download } from 'lucide-react'
import ExportModal from '../../../Common/CommonComponents/ExportModal'
import {
    CLASS_OPTIONS,
    DAY_OPTIONS,
    ROUTE_STOPS,
    SECTION_OPTIONS,
    filterRouteStops,
} from './routeStopsData'

const thClass = 'px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'
const tdClass = 'px-2 py-4 text-[var(--erp-slate)]'

const RouteStops = () => {
    const [search, setSearch] = useState('')
    const [className, setClassName] = useState('12th')
    const [section, setSection] = useState('A')
    const [day, setDay] = useState('Monday')
    const [exportModal, setExportModal] = useState(false)

    const filteredStops = useMemo(() => filterRouteStops({
        stops: ROUTE_STOPS,
        search,
        className,
        section,
        day,
    }), [search, className, section, day])

    const clearFilters = () => {
        setSearch('')
        setClassName('')
        setSection('')
        setDay('')
    }

    return (
        <section className='space-y-6'>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex flex-col md:flex-row md:items-end md:justify-between gap-4'>
                    <button
                        type='button'
                        onClick={clearFilters}
                        className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-2 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors cursor-pointer w-fit'
                    >
                        Clear Filters
                    </button>
                    <div className='flex flex-col gap-y-2 md:max-w-xs w-full'>
                        <label htmlFor='stop-search' className='text-sm font-medium text-slate-600'>Search</label>
                        <input
                            id='stop-search'
                            type='text'
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder='Pickup point, landmark...'
                            className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        />
                    </div>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 lg:mt-8 mt-4'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='class-filter' className='text-sm font-medium text-slate-600'>Class</label>
                        <select
                            id='class-filter'
                            value={className}
                            onChange={(event) => setClassName(event.target.value)}
                            className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        >
                            <option value=''>All</option>
                            {CLASS_OPTIONS.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='section-filter' className='text-sm font-medium text-slate-600'>Sec</label>
                        <select
                            id='section-filter'
                            value={section}
                            onChange={(event) => setSection(event.target.value)}
                            className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        >
                            <option value=''>All</option>
                            {SECTION_OPTIONS.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='day-filter' className='text-sm font-medium text-slate-600'>Day</label>
                        <select
                            id='day-filter'
                            value={day}
                            onChange={(event) => setDay(event.target.value)}
                            className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        >
                            <option value=''>All</option>
                            {DAY_OPTIONS.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4'>
                    <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Route Stops List</h2>
                    <button
                        type='button'
                        onClick={() => setExportModal(true)}
                        className='inline-flex items-center gap-2 bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors cursor-pointer uppercase'
                    >
                        <Download size={16} />
                        Export
                    </button>
                </div>

                <div className='flex gap-x-2 items-center mb-4'>
                    <select className='px-2 py-1.5 bg-white text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl text-sm'>
                        <option value='10'>10</option>
                        <option value='20'>20</option>
                        <option value='30'>30</option>
                    </select>
                    <span className='text-sm text-[var(--erp-indigo)]'>Entries Per Page</span>
                </div>

                <div className='relative overflow-x-auto'>
                    <table className='w-full text-sm text-left min-w-[800px] tabular-nums'>
                        <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                            <tr>
                                <th className={`${thClass} rounded-s-lg text-center`}>Stop No</th>
                                <th className={thClass}>Pickup Point</th>
                                <th className={thClass}>Arrival Time</th>
                                <th className={thClass}>Departure Time</th>
                                <th className={`${thClass} text-center`}>Students Boarding</th>
                                <th className={`${thClass} rounded-e-lg`}>Landmark</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStops.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className='px-2 py-8 text-center text-[var(--erp-slate)]'>
                                        No route stops found for the selected filters.
                                    </td>
                                </tr>
                            ) : (
                                filteredStops.map((stop) => (
                                    <tr key={stop.id} className='border-b border-[var(--erp-line)] hover:bg-slate-50'>
                                        <td className={`${tdClass} rounded-s-lg text-center font-medium text-[var(--erp-ink)]`}>
                                            {stop.stopNo}
                                        </td>
                                        <td className={`${tdClass} font-medium text-[var(--erp-ink)]`}>{stop.pickupPoint}</td>
                                        <td className={tdClass}>{stop.arrivalTime}</td>
                                        <td className={tdClass}>{stop.departureTime}</td>
                                        <td className={`${tdClass} text-center font-medium text-[var(--erp-ink)]`}>
                                            {stop.studentsBoarding}
                                        </td>
                                        <td className={`${tdClass} rounded-e-lg`}>{stop.landmark}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4 pt-2'>
                    <p className='text-sm font-medium text-[var(--erp-indigo)]'>
                        Showing 1 to {filteredStops.length} of {filteredStops.length} entries
                    </p>
                    <div className='flex items-center gap-2'>
                        <button type='button' className='size-8 flex items-center justify-center rounded-full border border-[#E2E8F0] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'>
                            <ChevronLeft size={16} />
                        </button>
                        <button type='button' className='size-8 flex items-center justify-center rounded-full bg-[var(--erp-indigo)] text-white text-sm font-medium cursor-pointer'>
                            1
                        </button>
                        <button type='button' className='size-8 flex items-center justify-center rounded-full border border-[#E2E8F0] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'>
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />
        </section>
    )
}

export default RouteStops
