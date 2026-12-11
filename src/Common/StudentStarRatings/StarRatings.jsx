import React, { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { EllipsisIcon, ChevronLeft, ChevronRight, Plus, Download, Trophy, Star } from 'lucide-react'
import Dropdown from '../CommonComponents/Dropdown'
import ExportModal from '../CommonComponents/ExportModal'
import EditRequestModal from '../CommonComponents/EditRequestModal'
import DeleteRequestModal from '../CommonComponents/DeleteRequestModal'
import ViewRecordModal from '../CommonComponents/ViewRecordModal'
import StarRatingDisplay from './Components/StarRatingDisplay'
import { useStarRatingsRouteBase } from './useStarRatingsRouteBase'
import {
    ACADEMIC_YEARS,
    RATING_CATEGORY,
    SOY_MONTH_COUNT,
    getAvailableSomMonths,
    getClassSectionOptions,
    getConsolidatedSoyRatings,
    getSomRatings,
    getStarOfMonth,
    getStarOfYear,
} from './studentStarRatingsData'

const StarRatings = ({ view = 'som' }) => {
    const routeBase = useStarRatingsRouteBase()
    const isSom = view === 'som'
    const months = useMemo(() => getAvailableSomMonths(), [])
    const classSectionOptions = useMemo(() => getClassSectionOptions(), [])
    const [search, setSearch] = useState('')
    const [classSection, setClassSection] = useState('')
    const [selectedMonth, setSelectedMonth] = useState(months[months.length - 1] ?? '')
    const [academicYear, setAcademicYear] = useState(ACADEMIC_YEARS[0])
    const [exportModal, setExportModal] = useState(false)
    const [editRequestModal, setEditRequestModal] = useState(false)
    const [deleteRequestModal, setDeleteRequestModal] = useState(false)
    const [selectedRatingForView, setSelectedRatingForView] = useState(null)

    const somRatings = useMemo(() => {
        return getSomRatings().filter((item) => {
            const matchesMonth = !selectedMonth || item.month === selectedMonth
            const matchesClass = !classSection || item.classSection === classSection
            const query = search.trim().toLowerCase()
            const matchesSearch = !query
                || item.studentName.toLowerCase().includes(query)
                || item.studentId.toLowerCase().includes(query)
                || item.rollNumber.toLowerCase().includes(query)
                || item.ratingId.toLowerCase().includes(query)
            return matchesMonth && matchesClass && matchesSearch
        })
    }, [selectedMonth, classSection, search])

    const soyRatings = useMemo(
        () => getConsolidatedSoyRatings(academicYear),
        [academicYear],
    )

    const filteredSoyRatings = useMemo(() => {
        const query = search.trim().toLowerCase()
        if (!query) return soyRatings
        return soyRatings.filter((item) =>
            item.studentName.toLowerCase().includes(query)
            || item.studentId.toLowerCase().includes(query)
            || item.rollNumber.toLowerCase().includes(query),
        )
    }, [soyRatings, search])

    const starOfMonth = useMemo(
        () => (selectedMonth ? getStarOfMonth(selectedMonth) : null),
        [selectedMonth],
    )

    const starOfYear = useMemo(
        () => getStarOfYear(academicYear),
        [academicYear],
    )
    const soyRows = useMemo(
        () => getConsolidatedSoyRatings(academicYear).map((entry, index) => ({ ...entry, rank: index + 1 })),
        [academicYear],
    )

    const clearFilters = () => {
        setSearch('')
        setClassSection('')
        if (isSom) {
            setSelectedMonth(months[months.length - 1] ?? '')
        } else {
            setAcademicYear(ACADEMIC_YEARS[0])
        }
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex justify-between md:items-center sm:items-stretch md:flex-row sm:flex-col flex-col gap-y-4'>
                    <button
                        type='button'
                        onClick={clearFilters}
                        className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-1.5 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'
                    >
                        Clear Filters
                    </button>
                    {!isSom && (
                        <p className='text-sm text-[var(--erp-slate)]'>
                            Annual rating consolidated from {SOY_MONTH_COUNT} months of SOM data.
                        </p>
                    )}
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:mt-6 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='search' className='text-sm font-medium text-slate-600'>Search</label>
                        <input
                            id='search'
                            type='text'
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder='Name, roll no., student ID...'
                            className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='class-section' className='text-sm font-medium text-slate-600'>Class & Section</label>
                        <select
                            id='class-section'
                            value={classSection}
                            onChange={(e) => setClassSection(e.target.value)}
                            className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full bg-white'
                        >
                            <option value=''>All</option>
                            {classSectionOptions.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                    {isSom ? (
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='month' className='text-sm font-medium text-slate-600'>Month</label>
                            <select
                                id='month'
                                value={selectedMonth}
                                onChange={(e) => setSelectedMonth(e.target.value)}
                                className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full bg-white'
                            >
                                {months.map((month) => (
                                    <option key={month} value={month}>{month}</option>
                                ))}
                            </select>
                        </div>
                    ) : (
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='academic-year' className='text-sm font-medium text-slate-600'>Academic Year</label>
                            <select
                                id='academic-year'
                                value={academicYear}
                                onChange={(e) => setAcademicYear(e.target.value)}
                                className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full bg-white'
                            >
                                {ACADEMIC_YEARS.map((year) => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                        </div>
                    )}
                </div>
            </div>

            {isSom && starOfMonth && (
                <div
                    className='mt-6 rounded-2xl border border-[var(--erp-line)] shadow-xs p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'
                    style={{ background: 'linear-gradient(135deg, #515DEF14 0%, #FFC10714 100%)' }}
                >
                    <div className='flex items-center gap-4'>
                        <div className='size-12 rounded-full bg-[#FFC10733] flex items-center justify-center'>
                            <Trophy className='text-[#B8860B]' size={24} />
                        </div>
                        <div>
                            <p className='text-sm font-medium text-[#B8860B]'>Star of the Month — {starOfMonth.month}</p>
                            <h3 className='text-xl font-bold text-[var(--erp-ink)]'>{starOfMonth.studentName}</h3>
                            <p className='text-sm text-[var(--erp-slate)]'>
                                Class {starOfMonth.classSection} · Roll No. {starOfMonth.rollNumber} · {starOfMonth.studentId}
                            </p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#FFC10766]'>
                        <Star size={18} className='fill-[#FFC107] text-[#FFC107]' />
                        <StarRatingDisplay rating={starOfMonth.rating} />
                    </div>
                </div>
            )}

            {!isSom && starOfYear && (
                <div
                    className='mt-6 rounded-2xl border border-[var(--erp-line)] shadow-xs p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'
                    style={{ background: 'linear-gradient(135deg, #515DEF14 0%, #FFC10714 100%)' }}
                >
                    <div className='flex items-center gap-4'>
                        <div className='size-12 rounded-full bg-[#FFC10733] flex items-center justify-center'>
                            <Trophy className='text-[#B8860B]' size={24} />
                        </div>
                        <div>
                            <p className='text-sm font-medium text-[#B8860B]'>Star of the Year — {academicYear}</p>
                            <h3 className='text-xl font-bold text-[var(--erp-ink)]'>{starOfYear.studentName}</h3>
                            <p className='text-sm text-[var(--erp-slate)]'>
                                Class {starOfYear.classSection} · Roll No. {starOfYear.rollNumber} · {starOfYear.studentId}
                            </p>
                        </div>
                    </div>
                    <div className='text-right'>
                        <p className='text-xs text-slate-600 mb-1'>
                            Avg across {starOfYear.monthsRated}/{SOY_MONTH_COUNT} months
                        </p>
                        <div className='flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#FFC10766]'>
                            <Star size={18} className='fill-[#FFC107] text-[#FFC107]' />
                            <span className='text-lg font-bold text-[var(--erp-ink)]'>{starOfYear.averageRating}</span>
                            <StarRatingDisplay rating={starOfYear.annualRating} />
                        </div>
                    </div>
                </div>
            )}

            {!isSom && (
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-6 overflow-x-auto'>
                    <h2 className='text-lg font-semibold'>SOY consolidation</h2>
                    <p className='text-sm text-[var(--erp-slate)] mt-1 mb-3'>Derived from monthly SOM ratings for {academicYear}. Consolidated score is the average of months that have a rating. Official QMIS SOY format is still pending.</p>
                    {soyRows.length === 0 && <p className='text-sm text-[var(--erp-slate)]'>No monthly ratings yet. Add Star of the Month ratings to produce a consolidation.</p>}
                    {soyRows.length > 0 && (
                        <table className='w-full text-sm tabular-nums'>
                            <thead className='text-xs bg-[var(--erp-canvas)]'>
                                <tr>{['Rank', 'Name', 'Class', 'Month-wise scores', 'Months', 'Consolidated', 'Result'].map((label) => <th key={label} className='px-2 py-3 text-left'>{label}</th>)}</tr>
                            </thead>
                            <tbody>
                                {soyRows.map((row) => (
                                    <tr key={row.studentId} className='border-b border-[var(--erp-line)]'>
                                        <td className='px-2 py-3'>{row.rank}</td>
                                        <td className='px-2 py-3'>{row.studentName}</td>
                                        <td className='px-2 py-3'>{row.classSection}</td>
                                        <td className='px-2 py-3'>{row.monthlyRatings.map((item) => `${item.month}: ${item.rating}`).join(', ')}</td>
                                        <td className='px-2 py-3'>{row.monthsRated}</td>
                                        <td className='px-2 py-3'>{row.averageRating}</td>
                                        <td className='px-2 py-3'>{row.rank === 1 ? 'Star of the Year' : 'Considered'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-8'>
                <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>
                        {isSom ? 'Star of the Month' : 'Star of the Year'}
                    </h2>
                    <div className='flex gap-x-2'>
                        {isSom && (
                            <NavLink
                                to={`${routeBase}/add-ratings`}
                                className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'
                            >
                                <Plus size={16} />
                                Add Ratings
                            </NavLink>
                        )}
                        <button
                            type='button'
                            onClick={() => setExportModal(true)}
                            className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'
                        >
                            <Download size={16} />
                            Export
                        </button>
                    </div>
                </div>

                {isSom ? (
                    <div className='relative overflow-x-auto'>
                        <table className='w-full text-sm text-left rtl:text-right tabular-nums'>
                            <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                                <tr className='rounded-lg'>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg'>Rating ID</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Month</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Student Name</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Roll No.</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Class</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>{RATING_CATEGORY}</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Description</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Rated By</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg'>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {somRatings.length === 0 ? (
                                    <tr>
                                        <td colSpan={9} className='px-2 py-8 text-center text-[var(--erp-slate)]'>
                                            No star ratings found for the selected filters.
                                        </td>
                                    </tr>
                                ) : (
                                    somRatings.map((entry) => (
                                        <tr
                                            key={entry.ratingId}
                                            className={`border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg ${
                                                starOfMonth?.ratingId === entry.ratingId ? 'bg-[#FFC10708]' : ''
                                            }`}
                                        >
                                            <td className='px-2 py-4 rounded-s-lg'>{entry.ratingId}</td>
                                            <td className='px-2 py-4'>{entry.month}</td>
                                            <td className='px-2 py-4 font-medium text-[var(--erp-ink)]'>{entry.studentName}</td>
                                            <td className='px-2 py-4'>{entry.rollNumber}</td>
                                            <td className='px-2 py-4'>{entry.classSection}</td>
                                            <td className='px-2 py-4'>
                                                <StarRatingDisplay rating={entry.rating} />
                                            </td>
                                            <td className='px-2 py-4 max-w-xs truncate' title={entry.description}>
                                                {entry.description}
                                            </td>
                                            <td className='px-2 py-4'>{entry.ratedByRole}</td>
                                            <td className='px-2 py-4 text-center rounded-e-lg'>
                                                <Dropdown buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}>
                                                    <button
                                                        type='button'
                                                        onClick={() => setSelectedRatingForView(entry)}
                                                        className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'
                                                    >
                                                        View
                                                    </button>
                                                    <button
                                                        type='button'
                                                        onClick={() => setEditRequestModal(true)}
                                                        className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        type='button'
                                                        onClick={() => setDeleteRequestModal(true)}
                                                        className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'
                                                    >
                                                        Delete
                                                    </button>
                                                </Dropdown>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className='relative overflow-x-auto'>
                        <table className='w-full text-sm text-left rtl:text-right tabular-nums'>
                            <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                                <tr className='rounded-lg'>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg'>Student Name</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Roll No.</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Class</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Months Rated</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Average Rating</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Annual Rating</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg'>Academic Year</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredSoyRatings.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className='px-2 py-8 text-center text-[var(--erp-slate)]'>
                                            No consolidated ratings found for the selected academic year.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredSoyRatings.map((entry) => (
                                        <tr
                                            key={entry.studentId}
                                            className={`border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg ${
                                                starOfYear?.studentId === entry.studentId ? 'bg-[#FFC10708]' : ''
                                            }`}
                                        >
                                            <td className='px-2 py-4 rounded-s-lg font-medium text-[var(--erp-ink)]'>{entry.studentName}</td>
                                            <td className='px-2 py-4'>{entry.rollNumber}</td>
                                            <td className='px-2 py-4'>{entry.classSection}</td>
                                            <td className='px-2 py-4'>{entry.monthsRated} / {SOY_MONTH_COUNT}</td>
                                            <td className='px-2 py-4 font-semibold text-[var(--erp-ink)]'>{entry.averageRating}</td>
                                            <td className='px-2 py-4'>
                                                <StarRatingDisplay rating={entry.annualRating} />
                                            </td>
                                            <td className='px-2 py-4 rounded-e-lg'>{entry.academicYear}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <div className='flex justify-between items-center px-4 mt-4'>
                <p className='text-sm font-medium text-[var(--erp-indigo)]'>
                    Showing {isSom ? somRatings.length : filteredSoyRatings.length} entries
                </p>
                <div className='flex justify-center gap-x-2 flex-wrap'>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer'>
                        <ChevronLeft size={16} />
                    </button>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white border border-[#E2E8F0] rounded-full cursor-pointer'>
                        1
                    </button>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer'>
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />
            <EditRequestModal editRequestModal={editRequestModal} setEditRequestModal={setEditRequestModal} />
            <DeleteRequestModal deleteRequestModal={deleteRequestModal} setDeleteRequestModal={setDeleteRequestModal} />
            <ViewRecordModal
                isOpen={Boolean(selectedRatingForView)}
                onClose={() => setSelectedRatingForView(null)}
                data={selectedRatingForView}
                title={selectedRatingForView?.studentName ? `${selectedRatingForView.studentName} - Star Rating Details` : 'Star Rating Details'}
            />
        </section>
    )
}

export default StarRatings
