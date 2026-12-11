import React, { Suspense } from 'react'
import FeedbackState from '../Common/ui/FeedbackState'

export const RouteSuspenseFallback = () => (
    <div className='p-4 sm:p-6'>
        <FeedbackState kind='loading' compact />
    </div>
)

export const withRouteSuspense = (element) => (
    <Suspense fallback={<RouteSuspenseFallback />}>{element}</Suspense>
)
