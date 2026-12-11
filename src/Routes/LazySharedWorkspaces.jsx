import React, { Suspense, lazy } from 'react'
import FeedbackState from '../Common/ui/FeedbackState'

const LazyReportsWorkspace = lazy(() => import('../Common/ReportsAnalytics/UniversalReportsAnalyticsWorkspace'))
const LazyAttendanceWorkspace = lazy(() => import('../Common/AttendanceAndLeave/AttendanceAndLeaveWorkspace'))
const LazyEscalationList = lazy(() => import('../Common/EscalationManagement/EscalationListPage'))
const LazyAddEscalation = lazy(() => import('../Common/EscalationManagement/AddEscalationPage'))
const LazyViewEscalation = lazy(() => import('../Common/EscalationManagement/ViewEscalationPage'))

const Fallback = () => (
    <div className='p-4 sm:p-6'>
        <FeedbackState kind='loading' compact />
    </div>
)

export const UniversalReportsAnalyticsWorkspace = (props) => (
    <Suspense fallback={<Fallback />}>
        <LazyReportsWorkspace {...props} />
    </Suspense>
)

export const AttendanceAndLeaveWorkspace = (props) => (
    <Suspense fallback={<Fallback />}>
        <LazyAttendanceWorkspace {...props} />
    </Suspense>
)

export const EscalationListPage = (props) => (
    <Suspense fallback={<Fallback />}>
        <LazyEscalationList {...props} />
    </Suspense>
)

export const AddEscalationPage = (props) => (
    <Suspense fallback={<Fallback />}>
        <LazyAddEscalation {...props} />
    </Suspense>
)

export const ViewEscalationPage = (props) => (
    <Suspense fallback={<Fallback />}>
        <LazyViewEscalation {...props} />
    </Suspense>
)
