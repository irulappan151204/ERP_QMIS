import { NavLink, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import {
    getActivityById,
    getPersonInCharge,
    mdApprovalBadgeColor,
} from './activitiesData'
import { getActivityConfig, getActivityRoutes } from './activityConfigs'
import { getClassDisplayLabel } from '../RBAC/academicsCatalogData'

const DetailRow = ({ label, value }) => (
    <div className='flex flex-col gap-1 sm:flex-row sm:gap-4 py-3 border-b border-[var(--erp-line)] last:border-b-0'>
        <span className='text-sm font-medium text-[var(--erp-slate)] sm:w-40 shrink-0'>{label}</span>
        <span className='text-sm text-[var(--erp-ink)]'>{value || '—'}</span>
    </div>
)

export default function ViewActivityPage({ roleKey, activityType }) {
    const { id } = useParams()
    const config = getActivityConfig(activityType)
    const routes = getActivityRoutes(activityType, roleKey)
    const activity = getActivityById(id)
    const approvalStatusHeader = roleKey === 'admin' ? 'Super Admin Approval Status' : 'MD Approval Status'
    const players = activity?.players || []

    if (!activity || activity.type !== activityType) {
        return (
            <section className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-6'>
                <p className='text-[var(--erp-slate)]'>Activity not found.</p>
                <NavLink to={routes.list} className='inline-block mt-4 text-sm text-[var(--erp-indigo)] hover:underline'>
                    Back to list
                </NavLink>
            </section>
        )
    }

    return (
        <section className='space-y-6'>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <NavLink
                    to={routes.list}
                    className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] hover:underline mb-4'
                >
                    <ArrowLeft size={16} />
                    Back to {config.listTitle}
                </NavLink>
                <h1 className='text-xl font-semibold text-[var(--erp-ink)]'>{activity.eventName}</h1>
                <p className='text-sm text-[var(--erp-slate)] mt-1'>{config.formTitle}</p>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <DetailRow label='Event Name' value={activity.eventName} />
                <DetailRow label='Event Type' value={activity.eventType} />
                <DetailRow label='Class' value={getClassDisplayLabel(activity.className)} />
                <DetailRow label='Event Date' value={activity.eventDate} />
                <DetailRow label='Start Time' value={activity.startTime} />
                <DetailRow label='End Time' value={activity.endTime} />
                <DetailRow label='Venue' value={activity.venue} />
                <DetailRow label={config.personLabel} value={getPersonInCharge(activity, config.personField)} />
                <DetailRow label='Description' value={activity.description} />
                <DetailRow label='Submitted By' value={activity.submittedBy} />
                <DetailRow label='Submitted Date' value={activity.submittedDate} />
                <div className='flex flex-col gap-1 sm:flex-row sm:gap-4 py-3'>
                    <span className='text-sm font-medium text-[var(--erp-slate)] sm:w-40 shrink-0'>{approvalStatusHeader}</span>
                    <span className={`inline-flex w-fit px-2 py-1 rounded-lg text-xs font-semibold ${mdApprovalBadgeColor[activity.mdApprovalStatus]}`}>
                        {activity.mdApprovalStatus}
                    </span>
                </div>
            </div>

            {players.length > 0 && (
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                    <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
                        <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Player Results</h2>
                        <span className='text-sm font-medium text-[var(--erp-indigo)]'>{players.length} Players</span>
                    </div>
                    <div className='relative overflow-x-auto'>
                        <table className='w-full text-sm text-left tabular-nums'>
                            <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap'>
                                <tr>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg'>Rank</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Player Name</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Category</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Class</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>School</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Rating</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Score</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Tie Break</th>
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg'>Result</th>
                                </tr>
                            </thead>
                            <tbody>
                                {players.map((player) => (
                                    <tr key={player.id} className='border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50'>
                                        <td className='px-2 py-4 rounded-s-lg font-semibold text-[var(--erp-ink)]'>{player.rank || '-'}</td>
                                        <td className='px-2 py-4 font-medium text-[var(--erp-ink)]'>{player.name}</td>
                                        <td className='px-2 py-4'>{player.category}</td>
                                        <td className='px-2 py-4'>{player.className}</td>
                                        <td className='px-2 py-4'>{player.school}</td>
                                        <td className='px-2 py-4'>{player.rating}</td>
                                        <td className='px-2 py-4'>{player.score || '-'}</td>
                                        <td className='px-2 py-4'>{player.tieBreak || '-'}</td>
                                        <td className='px-2 py-4 rounded-e-lg'>{player.result || player.status || '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </section>
    )
}
