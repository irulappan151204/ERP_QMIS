import React, { lazy } from 'react'
import { Navigate, Route, Routes as ReactRoutes } from 'react-router-dom'
import FileRoomDashboard from '../Pages/FileRoom/FileRoomDashboard'
import { EnterpriseOperationsRoutes } from './EnterpriseOperationsRoutes'
import {
    UniversalReportsAnalyticsWorkspace,
    EscalationListPage,
    AddEscalationPage,
    ViewEscalationPage,
    AttendanceAndLeaveWorkspace,
} from './LazySharedWorkspaces'
import { withRouteSuspense } from './withRouteSuspense'

const FileRoomRepository = lazy(() => import('../Pages/FileRoom/FileRoomRepository'))
const FileRoomStorageMapping = lazy(() => import('../Pages/FileRoom/FileRoomStorageMapping'))
const FileRoomCheckoutRegister = lazy(() => import('../Pages/FileRoom/FileRoomCheckoutRegister'))
const FileRoomAccessApprovals = lazy(() => import('../Pages/FileRoom/FileRoomAccessApprovals'))
const FileRoomMovementLogs = lazy(() => import('../Pages/FileRoom/FileRoomMovementLogs'))
const FileRoomRetentionAudit = lazy(() => import('../Pages/FileRoom/FileRoomRetentionAudit'))

const FileRoomRoutes = () => {
    return (
        <ReactRoutes>
            <Route path="/file-room/dashboard" element={<FileRoomDashboard />} />
            <Route path="/file-room/documents" element={withRouteSuspense(<FileRoomRepository />)} />
            <Route path="/file-room/storage-mapping" element={withRouteSuspense(<FileRoomStorageMapping />)} />
            <Route path="/file-room/checkout-register" element={withRouteSuspense(<FileRoomCheckoutRegister />)} />
            <Route path="/file-room/access-approvals" element={withRouteSuspense(<FileRoomAccessApprovals />)} />
            <Route path="/file-room/movement-logs" element={withRouteSuspense(<FileRoomMovementLogs />)} />
            <Route path="/file-room/retention-audit" element={withRouteSuspense(<FileRoomRetentionAudit />)} />
            <Route path="/file-room/reports" element={<UniversalReportsAnalyticsWorkspace roleOverride="file-room" />} />
            <Route path="/file-room/reports-activity" element={<UniversalReportsAnalyticsWorkspace roleOverride="file-room" />} />
            <Route path="/file-room/activity-reports" element={<UniversalReportsAnalyticsWorkspace roleOverride="file-room" />} />
            <Route path="/file-room/reports-analytics" element={<UniversalReportsAnalyticsWorkspace roleOverride="file-room" />} />
            <Route path="/file-room/attendance-and-leave" element={<AttendanceAndLeaveWorkspace defaultTab="overview" />} />
            <Route path="/file-room/escalation-management" element={<EscalationListPage roleKey="fileroom" />} />
            <Route path="/file-room/escalation-management/add-escalation" element={<AddEscalationPage roleKey="fileroom" />} />
            <Route path="/file-room/escalation-management/view/:id" element={<ViewEscalationPage roleKey="fileroom" />} />

            {/* Standard Enterprise Operations */}
            {EnterpriseOperationsRoutes({ basePath: '/file-room', role: 'fileroom' })}

            <Route path="*" element={<Navigate to="/file-room/dashboard" replace />} />
        </ReactRoutes>
    )
}

export default FileRoomRoutes
