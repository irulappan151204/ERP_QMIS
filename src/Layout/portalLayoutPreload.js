import { ROLES } from '../constants/roles'

const LAYOUT_LOADERS = {
    [ROLES.SUPER_ADMIN]: () => import('./SuperAdminLayout'),
    [ROLES.ADMIN]: () => import('./AdminLayout'),
    [ROLES.STUDENT]: () => import('./StudentLayout'),
    [ROLES.PARENT]: () => import('./ParentLayout'),
    [ROLES.LIBRARIAN]: () => import('./LibrarianLayout'),
    [ROLES.PRM]: () => import('./PRMLayout'),
    [ROLES.GATEKEEPER]: () => import('./GateKeeperLayout'),
    [ROLES.GATEKEEPER_MANAGER]: () => import('./GateKeeperManagerLayout'),
    [ROLES.DIRECTOR]: () => import('./DirectorLayout'),
    [ROLES.PRINCIPAL]: () => import('./PrincipalLayout'),
    [ROLES.CANTEEN_MANAGER]: () => import('./CanteenManagerLayout'),
    [ROLES.IT_SUPPORT_MANAGER]: () => import('./ITSupportManagerLayout'),
    [ROLES.STATIONERY_STORE_MANAGER]: () => import('./StationeryStoreManagerLayout'),
    [ROLES.HOUSEKEEPING_MANAGER]: () => import('./HousekeepingManagerLayout'),
    [ROLES.MAINTENANCE_MANAGER]: () => import('./MaintenanceManagerLayout'),
    [ROLES.TRANSPORT_MANAGER]: () => import('./TransportManagerLayout'),
    [ROLES.TEACHER]: () => import('./TeacherLayout'),
    [ROLES.COORDINATOR]: () => import('./CoordinatorLayout'),
    [ROLES.JOINT_DIRECTOR]: () => import('./JointDirectorLayout'),
    [ROLES.JOINT_DIRECTOR_ASSISTANT]: () => import('./JointDirectorAssistantLayout'),
    [ROLES.JOINT_DIRECTOR_AUDIT]: () => import('./JointDirectorAuditLayout'),
    [ROLES.PROCESS_AUDITOR]: () => import('./ProcessAuditorLayout'),
    [ROLES.QUALITY_AUDITOR]: () => import('./QualityAuditorLayout'),
    [ROLES.HR]: () => import('./HRLayout'),
    [ROLES.ACCOUNT_HEAD]: () => import('./AccountHeadLayout'),
    [ROLES.DRIVER]: () => import('./DriverLayout'),
    [ROLES.PRO]: () => import('./ProLayout'),
    [ROLES.FILE_ROOM]: () => import('./FileRoomLayout'),
    [ROLES.CCTV]: () => import('./CctvLayout'),
}

/**
 * Preload the shared AppShell and the authenticated role's lazy layout module
 * before route transition so login never flashes a blank or suspended frame.
 */
export const preloadPortalLayout = async (role) => {
    const tasks = [import('./AppShell')]
    const loadLayout = role ? LAYOUT_LOADERS[role] : null
    if (loadLayout) tasks.push(loadLayout())
    await Promise.allSettled(tasks)
}
