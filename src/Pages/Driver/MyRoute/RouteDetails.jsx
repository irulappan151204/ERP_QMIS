import React from 'react'
import { InfoTile } from '../Components/VehicleShared'
import {
    ROUTE_DETAILS,
    ROUTE_INFO_TILES,
    routeStatusBadgeColor,
} from './routeDetailsData'

const RouteDetails = () => (
    <section className='space-y-6'>
        <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 md:p-6'>
            <div className='mb-6'>
                <h2 className='text-xl font-semibold text-[var(--erp-indigo)]'>Route Details</h2>
                <p className='text-sm text-[var(--erp-slate)] mt-1'>
                    Assigned route information, coverage, and student summary
                </p>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'>
                {ROUTE_INFO_TILES.map((tile) => (
                    <InfoTile
                        key={tile.key}
                        icon={tile.icon}
                        label={tile.label}
                        value={ROUTE_DETAILS[tile.key]}
                        iconTone={tile.iconTone}
                        isStatus={tile.isStatus}
                        statusClassName={routeStatusBadgeColor[ROUTE_DETAILS.status]}
                    />
                ))}
            </div>
        </div>
    </section>
)

export default RouteDetails
