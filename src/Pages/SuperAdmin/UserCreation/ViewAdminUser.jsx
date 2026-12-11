import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Save, ShieldCheck } from 'lucide-react'
import AdminPermissionsPanel from './Components/AdminPermissionsPanel'
import {
    ADMIN_PERMISSION_MODULES,
    ADMIN_ROLE_LABEL,
    ADMIN_USER_STATUSES,
    getAdminUserById,
    getPermissionLabels,
    ROUTE_BASE,
    statusBadgeColor,
    updateAdminUser,
} from './adminUsersData'
import { Button, ConfirmAction, IntegrationNotice } from '../../../Common/ui'
import { summarizePermissionChanges } from '../../../Common/ui/governance'

const Field = ({ label, value }) => (
    <div className='flex flex-col gap-y-1'>
        <span className='text-base font-medium text-slate-600'>{label}</span>
        <span className='text-sm text-[var(--erp-ink)] wrap-break-word'>{value || '—'}</span>
    </div>
)

const ViewAdminUser = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [user, setUser] = useState(() => getAdminUserById(id))
    const [isEditing, setIsEditing] = useState(false)
    const [form, setForm] = useState(() => ({
        status: user?.status ?? 'Active',
        permissions: { ...(user?.permissions ?? {}) },
    }))
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [confirmOpen, setConfirmOpen] = useState(false)

    const togglePermission = (key) => {
        setForm((prev) => ({
            ...prev,
            permissions: {
                ...prev.permissions,
                [key]: !prev.permissions[key],
            },
        }))
    }

    const toggleAllPermissions = (enabled) => {
        setForm((prev) => ({
            ...prev,
            permissions: Object.fromEntries(
                ADMIN_PERMISSION_MODULES
                    .filter((module) => !module.alwaysOn)
                    .map((module) => [module.key, enabled]),
            ),
        }))
    }

    const handleSave = () => {
        const result = updateAdminUser(id, {
            status: form.status,
            permissions: form.permissions,
        })

        if (!result.success) {
            setError(result.message)
            setMessage('')
            return
        }

        setUser(result.user)
        setIsEditing(false)
        setConfirmOpen(false)
        setMessage('Administrator permissions updated successfully.')
        setError('')
    }

    if (!user) {
        return (
            <section className='space-y-6'>
                <Button
                    variant='secondary'
                    onClick={() => navigate(ROUTE_BASE)}
                    icon={<ArrowLeft size={16} />}
                >
                    Back to list
                </Button>
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8 text-center text-[var(--erp-slate)]'>
                    Administrator user not found.
                </div>
            </section>
        )
    }

    const permissionLabels = getPermissionLabels(isEditing ? form.permissions : user.permissions)
    const permissionChanges = summarizePermissionChanges(
        user.permissions,
        form.permissions,
        ADMIN_PERMISSION_MODULES,
    )
    const statusChanged = form.status !== user.status

    return (
        <section className='space-y-6'>
            <Button
                variant='secondary'
                onClick={() => navigate(ROUTE_BASE)}
                icon={<ArrowLeft size={16} />}
            >
                Back to list
            </Button>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex flex-wrap items-center gap-3'>
                    <div className='p-2 rounded-xl bg-[var(--erp-indigo)]/10 text-[var(--erp-indigo)]'>
                        <ShieldCheck size={20} />
                    </div>
                    <div className='min-w-0 flex-1'>
                        <h1 className='text-2xl font-semibold text-[var(--erp-ink)]'>{user.name}</h1>
                        <p className='text-sm text-[var(--erp-slate)] mt-1'>{user.email}</p>
                    </div>
                    <span className='inline-flex px-3 py-1.5 rounded-lg text-sm font-semibold bg-[#515DEF33] text-[var(--erp-indigo)]'>
                        {ADMIN_ROLE_LABEL}
                    </span>
                    <span className={`inline-flex px-3 py-1.5 rounded-lg text-sm font-semibold ${statusBadgeColor[user.status]}`}>
                        {user.status}
                    </span>
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-lg font-semibold text-[var(--erp-ink)] mb-6'>Account Details</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                    <Field label='Admin ID' value={user.id} />
                    <Field label='Employee ID' value={user.employeeId} />
                    <Field label='Department' value={user.department} />
                    <Field label='Username' value={user.username} />
                    <Field label='Mobile Number' value={user.mobileNumber} />
                    <Field label='Created By' value={user.createdBy} />
                    <Field label='Created On' value={user.createdAt} />
                    <Field label='Role' value={ADMIN_ROLE_LABEL} />
                    <Field label='Login Email' value={user.email} />
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex flex-wrap items-center justify-between gap-3 mb-4'>
                    <h2 className='text-lg font-semibold text-[var(--erp-ink)]'>Module Permissions</h2>
                    {!user.isSystem && (
                        <button
                            type='button'
                            onClick={() => {
                                if (isEditing) {
                                    setForm({
                                        status: user.status,
                                        permissions: { ...user.permissions },
                                    })
                                    setIsEditing(false)
                                    setError('')
                                } else {
                                    setIsEditing(true)
                                    setMessage('')
                                }
                            }}
                            className='text-sm font-semibold text-[var(--erp-indigo)] hover:underline cursor-pointer'
                        >
                            {isEditing ? 'Cancel Edit' : 'Edit Permissions'}
                        </button>
                    )}
                </div>

                {isEditing ? (
                    <>
                        <IntegrationNotice
                            state='demo'
                            title='Local permission preview'
                            description='This prototype updates the current browser session only. The production RBAC API must enforce the same permissions on every protected endpoint.'
                            className='mb-5'
                        />
                        <div className='mb-6 max-w-xs'>
                            <label htmlFor='status' className='text-sm font-medium text-slate-600 block mb-2'>Status</label>
                            <select
                                id='status'
                                value={form.status}
                                onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}
                                className='text-sm border border-[var(--erp-line-strong)] rounded-xl px-3 py-2.5 w-full bg-white focus:outline-none focus:border-[var(--erp-indigo)]'
                            >
                                {ADMIN_USER_STATUSES.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                        </div>
                        <AdminPermissionsPanel
                            permissions={form.permissions}
                            onToggle={togglePermission}
                            onToggleAll={toggleAllPermissions}
                        />
                        <div className='mt-5 grid gap-3 sm:grid-cols-2' aria-live='polite'>
                            <div className='rounded-xl border border-[#4CAF5033] bg-[#4CAF500D] p-3'>
                                <p className='text-sm font-semibold text-[#257A29]'>Access to grant</p>
                                <p className='mt-1 text-sm text-[var(--erp-slate)]'>
                                    {permissionChanges.granted.length ? permissionChanges.granted.join(', ') : 'No new module access.'}
                                </p>
                            </div>
                            <div className='rounded-xl border border-[#F4433633] bg-[#F443360D] p-3'>
                                <p className='text-sm font-semibold text-[#B42318]'>Access to remove</p>
                                <p className='mt-1 text-sm text-[var(--erp-slate)]'>
                                    {permissionChanges.revoked.length ? permissionChanges.revoked.join(', ') : 'No module access removed.'}
                                </p>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className='flex flex-wrap gap-2'>
                        {permissionLabels.length === 0 ? (
                            <span className='text-sm text-[var(--erp-slate)]'>No module permissions assigned.</span>
                        ) : (
                            permissionLabels.map((label) => (
                                <span
                                    key={label}
                                    className='inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#515DEF33] text-[var(--erp-indigo)]'
                                >
                                    {label}
                                </span>
                            ))
                        )}
                    </div>
                )}
            </div>

            {message && (
                <div className='rounded-xl border border-[#4CAF5033] bg-[#4CAF500D] px-4 py-3 text-sm text-[#047857]'>
                    {message}
                </div>
            )}

            {error && (
                <div className='rounded-xl border border-[#F3B8C2] bg-[#FDECEF] px-4 py-3 text-sm text-[#DC2626]'>
                    {error}
                </div>
            )}

            {isEditing && (
                <div className='flex sm:justify-end justify-center'>
                    <Button
                        variant='primary'
                        onClick={() => setConfirmOpen(true)}
                        disabled={!permissionChanges.changedCount && !statusChanged}
                        icon={<Save size={16} />}
                    >
                        Save Permissions
                    </Button>
                </div>
            )}

            <ConfirmAction
                open={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                onConfirm={handleSave}
                title='Apply access changes?'
                description='These changes alter what this administrator can see and operate.'
                confirmLabel='Apply changes'
                tone={permissionChanges.revoked.length || form.status === 'Inactive' ? 'danger' : 'primary'}
            >
                <div className='space-y-2'>
                    <p><strong>{permissionChanges.granted.length}</strong> module(s) granted and <strong>{permissionChanges.revoked.length}</strong> revoked.</p>
                    {statusChanged && <p>Account status will change from <strong>{user.status}</strong> to <strong>{form.status}</strong>.</p>}
                    {form.status === 'Inactive' && <p>The user will be blocked at the next sign-in check.</p>}
                    <p>Dashboard access remains enabled. Backend authorization must independently enforce every module permission.</p>
                </div>
            </ConfirmAction>
        </section>
    )
}

export default ViewAdminUser
