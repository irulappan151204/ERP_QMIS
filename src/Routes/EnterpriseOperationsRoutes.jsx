import React, { Suspense, lazy } from 'react'
import { Navigate, Route } from 'react-router-dom'
import FeedbackState from '../Common/ui/FeedbackState'

const StoresProcurementWorkspace = lazy(() => import('../Common/StoresProcurement/StoresProcurementWorkspace'))
const PurchaseWorkflowWorkspace = lazy(() => import('../Common/Procurement/PurchaseWorkflowWorkspace'))
const StoreRequisitionWorkspace = lazy(() => import('../Common/StoresProcurement/StoreRequisitionWorkspace'))
const AssetManagementWorkspace = lazy(() => import('../Common/AssetManagement/AssetManagementWorkspace'))
const MaintenanceInventoryWorkspace = lazy(() => import('../Common/MaintenanceInventory/MaintenanceInventoryWorkspace'))
const GatePassSecurityWorkspace = lazy(() => import('../Common/GatePassSecurity/GatePassSecurityWorkspace'))
const VisitorsWorkspace = lazy(() => import('../Common/Visitors/VisitorsWorkspace'))
const FileRoomWorkspace = lazy(() => import('../Common/FileRoom/FileRoomWorkspace'))
const DepartmentTicketingWorkspace = lazy(() => import('../Common/DepartmentTicketing/DepartmentTicketingWorkspace'))
const DepartmentActivityMonitoringWorkspace = lazy(() => import('../Common/EmployeeActivityMonitoring/DepartmentActivityMonitoringWorkspace'))
const EnterpriseTaskWorkspace = lazy(() => import('../Common/TaskManagement/EnterpriseTaskWorkspace'))
const LostAndFoundWorkspace = lazy(() => import('../Common/LostAndFound/LostAndFoundWorkspace'))
const AuditeeObservationsWorkspace = lazy(() => import('../Common/AuditObservations/AuditeeObservationsWorkspace'))
const EscalationListPage = lazy(() => import('../Common/EscalationManagement/EscalationListPage'))
const AddEscalationPage = lazy(() => import('../Common/EscalationManagement/AddEscalationPage'))
const ViewEscalationPage = lazy(() => import('../Common/EscalationManagement/ViewEscalationPage'))
const AttendanceAndLeaveWorkspace = lazy(() => import('../Common/AttendanceAndLeave/AttendanceAndLeaveWorkspace'))
const StaffRelievingWorkspace = lazy(() => import('../Common/Relieving/StaffRelievingWorkspace'))
const UniversalReportsAnalyticsWorkspace = lazy(() => import('../Common/ReportsAnalytics/UniversalReportsAnalyticsWorkspace'))
const HostelManagementWorkspace = lazy(() => import('../Common/Hostel/HostelManagementWorkspace'))
const CommunicationPage = lazy(() => import('../Common/Communication/CommunicationPage'))
const AnnouncementListView = lazy(() => import('../Common/Announcement/AnnouncementListView'))
const ViewAnnouncementPage = lazy(() => import('../Common/Announcement/ViewAnnouncementPage'))
const AddAnnouncementForm = lazy(() => import('../Common/Announcement/AddAnnouncementForm'))
const AcademicCalendarPage = lazy(() => import('../Common/AcademicCalendar/AcademicCalendarPage'))

const withSuspense = (element) => (
    <Suspense
        fallback={
            <div className='p-4 sm:p-6'>
                <FeedbackState kind='loading' compact />
            </div>
        }
    >
        {element}
    </Suspense>
)

export const EnterpriseOperationsRoutes = ({ basePath, role = null }) => (
    <>
        {/* Universal Communication */}
        <Route path={`${basePath}/communication`} element={<Navigate to={`${basePath}/communication/inbox`} replace />} />
        <Route path={`${basePath}/communication/inbox`} element={withSuspense(<CommunicationPage roleKey={role} />)} />
        <Route path={`${basePath}/communication/inbox/:conversationId`} element={withSuspense(<CommunicationPage roleKey={role} />)} />

        {/* Universal Announcements */}
        <Route path={`${basePath}/announcement`} element={withSuspense(<AnnouncementListView roleKey={role} />)} />
        <Route path={`${basePath}/announcement/view/:id`} element={withSuspense(<ViewAnnouncementPage roleKey={role} />)} />
        <Route path={`${basePath}/announcement/add`} element={withSuspense(<AddAnnouncementForm roleKey={role} />)} />

        {/* Universal Academic Calendar */}
        <Route path={`${basePath}/academic-calendar`} element={withSuspense(<AcademicCalendarPage roleKey={role} />)} />
        <Route path={`${basePath}/calendar`} element={withSuspense(<AcademicCalendarPage roleKey={role} />)} />

        {/* 1. Stores & Procurement */}
        <Route path={`${basePath}/purchase-workflow`} element={withSuspense(<PurchaseWorkflowWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/store-requests`} element={withSuspense(<StoreRequisitionWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/asset-management`} element={withSuspense(<AssetManagementWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/maintenance-inventory`} element={withSuspense(<MaintenanceInventoryWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/stores-procurement`} element={withSuspense(<StoresProcurementWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/stores-procurement/:tab`} element={withSuspense(<StoresProcurementWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/stores`} element={withSuspense(<StoresProcurementWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/inventory`} element={withSuspense(<StoresProcurementWorkspace defaultTab='inventory' roleOverride={role} />)} />
        <Route path={`${basePath}/purchase-orders`} element={withSuspense(<StoresProcurementWorkspace defaultTab='purchase-orders' roleOverride={role} />)} />
        <Route path={`${basePath}/goods-receipt`} element={withSuspense(<StoresProcurementWorkspace defaultTab='goods-received-passes' roleOverride={role} />)} />
        <Route path={`${basePath}/goods-received`} element={withSuspense(<StoresProcurementWorkspace defaultTab='goods-received-passes' roleOverride={role} />)} />
        <Route path={`${basePath}/goods-received-pass-list`} element={withSuspense(<StoresProcurementWorkspace defaultTab='goods-received-passes' roleOverride={role} />)} />
        <Route path={`${basePath}/material-gate-pass`} element={withSuspense(<StoresProcurementWorkspace defaultTab='material-gate-passes' roleOverride={role} />)} />
        <Route path={`${basePath}/material-gate-pass-list`} element={withSuspense(<StoresProcurementWorkspace defaultTab='material-gate-passes' roleOverride={role} />)} />

        {/* 2. Gate Pass & Security */}
        <Route path={`${basePath}/gate-pass`} element={withSuspense(<GatePassSecurityWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/gate-pass/:tab`} element={withSuspense(<GatePassSecurityWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/security-gate`} element={withSuspense(<GatePassSecurityWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/visitors`} element={withSuspense(<VisitorsWorkspace roleOverride={role} />)} />

        {/* 3. Physical File Room */}
        <Route path={`${basePath}/file-room`} element={withSuspense(<FileRoomWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/file-room/:tab`} element={withSuspense(<FileRoomWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/physical-files`} element={withSuspense(<FileRoomWorkspace roleOverride={role} />)} />

        {/* 4. Department-Wise Ticketing */}
        <Route path={`${basePath}/department-ticketing`} element={withSuspense(<DepartmentTicketingWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/department-ticketing/:tab`} element={withSuspense(<DepartmentTicketingWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/helpdesk`} element={withSuspense(<DepartmentTicketingWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/ticketing`} element={withSuspense(<DepartmentTicketingWorkspace roleOverride={role} />)} />

        {/* 5. Hierarchical Activity Monitoring */}
        <Route path={`${basePath}/activity-monitoring`} element={withSuspense(<DepartmentActivityMonitoringWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/activity-monitoring/:tab`} element={withSuspense(<DepartmentActivityMonitoringWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/employee-monitoring`} element={withSuspense(<DepartmentActivityMonitoringWorkspace roleOverride={role} />)} />

        {/* 6. Universal Two-Way Tasks */}
        <Route path={`${basePath}/enterprise-tasks`} element={withSuspense(<EnterpriseTaskWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/tasks`} element={withSuspense(<EnterpriseTaskWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/task-management`} element={withSuspense(<EnterpriseTaskWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/task-management/workspace`} element={withSuspense(<EnterpriseTaskWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/task-management/my-tasks`} element={withSuspense(<EnterpriseTaskWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/task-management/assign-tasks`} element={withSuspense(<EnterpriseTaskWorkspace roleOverride={role} />)} />

        {/* 7. Lost & Found Management */}
        <Route path={`${basePath}/lost-and-found`} element={withSuspense(<LostAndFoundWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/lost-and-found/:tab`} element={withSuspense(<LostAndFoundWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/lost-found`} element={withSuspense(<LostAndFoundWorkspace roleOverride={role} />)} />

        {/* 8. Audit Observations (Bidirectional: Received & Responded for all Auditee Roles) */}
        <Route path={`${basePath}/audit-observations`} element={withSuspense(<AuditeeObservationsWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/audit-observations/:id`} element={withSuspense(<AuditeeObservationsWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/audit-compliance`} element={withSuspense(<AuditeeObservationsWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/received-observations`} element={withSuspense(<AuditeeObservationsWorkspace roleOverride={role} />)} />

        {/* 9. Universal Escalations (Sent & Received) */}
        <Route path={`${basePath}/escalation-management`} element={withSuspense(<EscalationListPage roleKey={role} />)} />
        <Route path={`${basePath}/escalation-management/add-escalation`} element={withSuspense(<AddEscalationPage roleKey={role} />)} />
        <Route path={`${basePath}/escalation-management/view/:id`} element={withSuspense(<ViewEscalationPage roleKey={role} />)} />
        <Route path={`${basePath}/escalations`} element={withSuspense(<EscalationListPage roleKey={role} />)} />

        {/* 10. Universal Leave & Attendance (My Leaves & Received Leaves) */}
        <Route path={`${basePath}/leave-request`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='my-leave' roleOverride={role} />)} />
        <Route path={`${basePath}/leave-request/my-leaves`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='my-leave' roleOverride={role} />)} />
        <Route path={`${basePath}/leave-request/my-requests`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='my-leave' roleOverride={role} />)} />
        <Route path={`${basePath}/leave-request/my-requests/add`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='my-leave' roleOverride={role} />)} />
        <Route path={`${basePath}/leave-request/my-requests/view`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='my-leave' roleOverride={role} />)} />
        <Route path={`${basePath}/leave-request/my-requests/view/:id`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='my-leave' roleOverride={role} />)} />
        <Route path={`${basePath}/leave-request/received-leaves`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='leave-management' roleOverride={role} />)} />
        <Route path={`${basePath}/leave-request/received`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='leave-management' roleOverride={role} />)} />
        <Route path={`${basePath}/leave-request/received/view`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='leave-management' roleOverride={role} />)} />
        <Route path={`${basePath}/leave-request/received/view/:id`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='leave-management' roleOverride={role} />)} />
        <Route path={`${basePath}/request-leave`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='my-leave' roleOverride={role} />)} />
        <Route path={`${basePath}/apply-leave`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='my-leave' roleOverride={role} />)} />
        <Route path={`${basePath}/my-attendance`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='my-attendance' roleOverride={role} />)} />
        <Route path={`${basePath}/staff-attendance`} element={withSuspense(<AttendanceAndLeaveWorkspace defaultTab='attendance' roleOverride={role} />)} />

        {/* 11. Staff Relieving & HR NOC Clearance */}
        <Route path={`${basePath}/relieving-request`} element={withSuspense(<StaffRelievingWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/relieving`} element={withSuspense(<StaffRelievingWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/hr-noc`} element={withSuspense(<StaffRelievingWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/staff-relieving`} element={withSuspense(<StaffRelievingWorkspace roleOverride={role} />)} />

        {/* 12. Universal Role-Based Reports & Analytics */}
        <Route path={`${basePath}/reports-analytics`} element={withSuspense(<UniversalReportsAnalyticsWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/reports`} element={withSuspense(<UniversalReportsAnalyticsWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/analytics`} element={withSuspense(<UniversalReportsAnalyticsWorkspace roleOverride={role} />)} />

        {/* 13. Institutional Hostel Accommodation & Bed Management */}
        <Route path={`${basePath}/hostel`} element={withSuspense(<HostelManagementWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/hostel-management`} element={withSuspense(<HostelManagementWorkspace roleOverride={role} />)} />
        <Route path={`${basePath}/hostel-management/:tab`} element={withSuspense(<HostelManagementWorkspace roleOverride={role} />)} />

        {/* Catchall Fallback */}
        <Route path="*" element={<Navigate to={`${basePath}/dashboard`} replace />} />
    </>
)

export default EnterpriseOperationsRoutes

