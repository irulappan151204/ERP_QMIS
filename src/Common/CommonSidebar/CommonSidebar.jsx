import React, { useState, useEffect, useRef, useMemo } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
    ChevronLeft,
    ChevronDown,
    X,
    Pin,
    PinOff,
    Search,
} from 'lucide-react'
import { PORTAL_LOGO, PORTAL_LOGO_ICON, PORTAL_LOGO_ALT } from '../../constants/portalLogo'
import { filterNavigationItems, isNavigationDestinationActive } from '../navigation/navigationHelpers'
import { getNavigationForPath } from '../navigation/navigationRegistry'
import {
    getNavigationPreferences,
    togglePinModule,
    subscribeNavigationChange,
    getModuleKey,
} from '../navigation/navigationCustomizationData'
import { useAuth } from '../../context/AuthContext'
import { getProfileLabel } from '../../Pages/Authentication/profileOptions'
import UserAvatar from '../ui/UserAvatar'

const CommonSidebar = ({ sidebarHidden, toggleSidebar, portalMeta }) => {
    const { role, name: authName, email: authEmail } = useAuth()
    const activeRole = portalMeta?.role || role
    const roleLabel = getProfileLabel(activeRole)
    const displayName = authName || (roleLabel ?? 'Staff User')

    const location = useLocation()
    const flyoutRef = useRef(null)

    const sidebarLinks = useMemo(
        () => getNavigationForPath(location.pathname, activeRole),
        [activeRole, location.pathname]
    )

    const [navPrefs, setNavPrefs] = useState(() =>
        getNavigationPreferences(activeRole, authEmail, sidebarLinks)
    )

    const [navQuery, setNavQuery] = useState('')
    const [openMenus, setOpenMenus] = useState({})
    const [collapsedGroups, setCollapsedGroups] = useState({})
    const [manuallyOpened, setManuallyOpened] = useState(null)
    const [flyoutTop, setFlyoutTop] = useState(88)

    useEffect(() => {
        setNavPrefs(getNavigationPreferences(activeRole, authEmail, sidebarLinks))
        return subscribeNavigationChange(() => {
            setNavPrefs(getNavigationPreferences(activeRole, authEmail, sidebarLinks))
        })
    }, [activeRole, authEmail, sidebarLinks])

    const filteredLinks = useMemo(
        () => filterNavigationItems(sidebarLinks, navQuery),
        [sidebarLinks, navQuery]
    )

    const moduleMap = useMemo(() => {
        const map = new Map()
        filteredLinks.forEach((item) => {
            map.set(getModuleKey(item), item)
        })
        return map
    }, [filteredLinks])

    const allModuleMap = useMemo(() => {
        const map = new Map()
        sidebarLinks.forEach((item) => {
            map.set(getModuleKey(item), item)
        })
        return map
    }, [sidebarLinks])

    const pinnedModules = useMemo(() => {
        if (navQuery.trim()) return []
        return navPrefs.pinnedIds
            .map((id) => allModuleMap.get(id))
            .filter(Boolean)
    }, [navPrefs.pinnedIds, allModuleMap, navQuery])

    const handleLinkClick = () => {
        if (window.innerWidth < 1024) {
            toggleSidebar()
        }
    }

    const toggleSubMenu = (id, event) => {
        setOpenMenus((prev) => ({
            ...prev,
            [id]: !prev[id],
        }))

        if (sidebarHidden) {
            if (event?.currentTarget) {
                const rect = event.currentTarget.getBoundingClientRect()
                const clampedTop = Math.max(16, Math.min(rect.top, window.innerHeight - 280))
                setFlyoutTop(clampedTop)
            }
            setManuallyOpened((prev) => (prev === id ? null : id))
        }
    }

    const toggleGroup = (groupId) => {
        setCollapsedGroups((prev) => ({
            ...prev,
            [groupId]: !prev[groupId],
        }))
    }

    useEffect(() => {
        const newOpenMenus = {}
        ;(sidebarLinks || []).filter(Boolean).forEach((link) => {
            if (link?.subLinks) {
                const isActive = link.subLinks.some(
                    (sub) =>
                        sub && (location.pathname === sub.to ||
                        location.pathname.startsWith(`${sub.to}/`))
                )
                if (isActive && link.id) {
                    newOpenMenus[link.id] = true
                }
            }
        })
        setOpenMenus(newOpenMenus)
    }, [location.pathname, sidebarLinks])

    useEffect(() => {
        if (!sidebarHidden) {
            setManuallyOpened(null)
        }
    }, [sidebarHidden])

    useEffect(() => {
        if (!sidebarHidden) return

        const handleClickOutside = (e) => {
            if (flyoutRef.current && !flyoutRef.current.contains(e.target)) {
                setOpenMenus({})
                setManuallyOpened(null)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [sidebarHidden])

    const handleTogglePin = (e, moduleId) => {
        e.stopPropagation()
        e.preventDefault()
        togglePinModule(activeRole, authEmail, moduleId, sidebarLinks)
        setNavPrefs(getNavigationPreferences(activeRole, authEmail, sidebarLinks))
    }

    const isSearching = Boolean(navQuery.trim())

    return (
        <aside
            id='portal-navigation'
            aria-label={`${portalMeta?.shortLabel || 'Portal'} navigation`}
            className={`bg-[#172033] flex flex-col h-full transition-colors duration-200 motion-reduce:transition-none fixed top-0 left-0 z-300 font-inter overflow-visible ${
                sidebarHidden
                    ? 'w-[280px] -translate-x-full lg:translate-x-0 lg:w-[90px] shadow-none'
                    : 'w-[280px] translate-x-0 shadow-[var(--erp-shadow-overlay)] lg:shadow-none'
            }`}
        >
            {/* Collapse / Expand Toggle Button */}
            <div className='hidden lg:flex justify-end relative z-50 px-2 pt-2'>
                <button
                    type='button'
                    onClick={toggleSidebar}
                    aria-label={sidebarHidden ? 'Expand navigation' : 'Collapse navigation'}
                    aria-expanded={!sidebarHidden}
                    className={`text-[#3F46C7] cursor-pointer flex items-center justify-center size-8 bg-white rounded-full p-1 border border-slate-200 relative translate-x-1/2 shadow-xs transition-transform ${
                        sidebarHidden ? 'rotate-180' : ''
                    }`}
                >
                    <ChevronLeft size={16} aria-hidden='true' />
                </button>
            </div>

            {/* User Profile Header */}
            <div className={`px-4 pt-3 pb-3 border-b border-white/10 ${sidebarHidden ? 'flex justify-center' : 'flex items-center gap-3'}`}>
                <NavLink to='/my-profile' className='relative shrink-0' title={displayName}>
                    <UserAvatar name={displayName} size='sm' className='ring-2 ring-white/20' />
                    <span className='absolute bottom-0 right-0 size-2.5 rounded-full bg-emerald-500 ring-2 ring-[#172033]' />
                </NavLink>
                {!sidebarHidden && (
                    <>
                        <div className='min-w-0 flex-1'>
                            <NavLink to='/my-profile' className='truncate text-sm font-semibold text-white hover:text-blue-300 transition-colors block'>
                                {displayName}
                            </NavLink>
                            <p className='truncate text-xs text-white/60'>
                                {portalMeta?.shortLabel || roleLabel}
                            </p>
                        </div>
                        <button
                            type='button'
                            onClick={toggleSidebar}
                            aria-label='Close navigation menu'
                            className='lg:hidden inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-white/60 hover:text-white hover:bg-white/10 cursor-pointer ml-auto'
                        >
                            <X size={18} />
                        </button>
                    </>
                )}
            </div>

            {/* Sidebar Filter Input */}
            {!sidebarHidden && (
                <div className='px-3 pt-3'>
                    <label className='relative block'>
                        <span className='sr-only'>Filter navigation menu</span>
                        <Search size={14} aria-hidden='true' className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/45' />
                        <input
                            type='search'
                            value={navQuery}
                            onChange={(e) => setNavQuery(e.target.value)}
                            placeholder='Filter menu...'
                            className='w-full rounded-xl border border-white/10 bg-white/5 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-white/40 focus:border-white/30 focus:bg-white/10 focus:outline-none'
                        />
                    </label>
                </div>
            )}

            {/* Scrollable Links Container */}
            <div className={`flex-1 px-3 py-3 flex flex-col gap-y-3 ${sidebarHidden ? 'overflow-visible' : 'overflow-y-auto sidebar-scroll-hide'}`}>
                {/* 1. Pinned Modules */}
                {pinnedModules.length > 0 && (
                    <div className='pb-2 border-b border-white/10'>
                        {!sidebarHidden && (
                            <div className='flex items-center justify-between px-3 pb-1 text-xs font-semibold text-amber-300/90'>
                                <span className='flex items-center gap-1.5'>
                                    <Pin size={12} className='fill-amber-400 rotate-45' />
                                    Pinned ({pinnedModules.length})
                                </span>
                            </div>
                        )}
                        <ul className='flex flex-col gap-y-1'>
                            {pinnedModules.map((item) => {
                                const key = getModuleKey(item)
                                const isActive = (item.to && item.to !== '#0')
                                    ? isNavigationDestinationActive(item.to, location.pathname)
                                    : item.subLinks?.some((s) => isNavigationDestinationActive(s.to, location.pathname))

                                return (
                                    <li key={`pinned-${key}`} className='relative group'>
                                        <div className='flex items-center gap-1'>
                                            <NavLink
                                                to={(item.to && item.to !== '#0') ? item.to : (item.subLinks?.[0]?.to ?? '#')}
                                                onClick={handleLinkClick}
                                                className={`flex flex-1 min-w-0 items-center gap-x-2.5 min-h-9 px-3 py-1.5 text-xs font-medium rounded-xl transition-colors cursor-pointer ${
                                                    isActive
                                                        ? 'text-slate-900 bg-white shadow-xs font-semibold'
                                                        : 'text-amber-100/85 hover:bg-white/10 hover:text-white'
                                                } ${sidebarHidden ? 'justify-center px-2' : 'justify-start'}`}
                                            >
                                                <item.icon width={17} height={17} className='shrink-0 text-amber-400' />
                                                {!sidebarHidden && (
                                                    <span className='flex-1 truncate text-left'>{item.title}</span>
                                                )}
                                            </NavLink>
                                            {!sidebarHidden && (
                                                <button
                                                    type='button'
                                                    onClick={(e) => handleTogglePin(e, key)}
                                                    title='Unpin module'
                                                    aria-label={`Unpin ${item.title}`}
                                                    className='size-7 shrink-0 rounded-lg opacity-70 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 hover:bg-white/15 flex items-center justify-center text-amber-400 transition-opacity cursor-pointer'
                                                >
                                                    <PinOff size={12} />
                                                </button>
                                            )}
                                        </div>

                                        {sidebarHidden && (
                                            <div className='absolute left-full top-1/2 -translate-y-1/2 pl-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50'>
                                                <div className='bg-[#172033] text-white text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl border border-white/10 flex items-center gap-1.5'>
                                                    <Pin size={10} className='fill-amber-400 rotate-45' />
                                                    <span>{item.title}</span>
                                                </div>
                                            </div>
                                        )}
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                )}

                {/* 2. Module Groups and Links */}
                <ul className='flex flex-col gap-y-2' ref={flyoutRef}>
                    {(navPrefs.groups || []).filter(Boolean).map((group, index) => {
                        const groupItems = (group?.moduleIds || [])
                            .map((id) => moduleMap.get(id))
                            .filter(Boolean)

                        if (groupItems.length === 0) {
                            return null
                        }

                        const groupId = group?.id || `nav-group-${index}`
                        const isGroupCollapsed = !isSearching && Boolean(collapsedGroups[groupId])

                        return (
                            <li key={groupId} className='rounded-xl'>
                                {!sidebarHidden && (
                                    <button
                                        type='button'
                                        onClick={() => toggleGroup(groupId)}
                                        aria-expanded={!isGroupCollapsed}
                                        className='flex w-full items-center justify-between px-3 pb-1 pt-2 text-xs font-semibold text-white/55 hover:text-white/85 transition-colors cursor-pointer'
                                    >
                                        <span className='truncate'>{group?.label || 'Modules'}</span>
                                        <ChevronDown
                                            size={13}
                                            className={`shrink-0 transition-transform ${isGroupCollapsed ? '-rotate-90' : ''}`}
                                        />
                                    </button>
                                )}

                                {!isGroupCollapsed && (
                                    <ul className='flex flex-col gap-y-1 mt-0.5'>
                                        {groupItems.map((item) => {
                                            const key = getModuleKey(item)
                                            const hasSubLinks = item.subLinks && item.subLinks.length > 0
                                            const isOpen = isSearching ? true : Boolean(openMenus[item.id])
                                            const isChildActive =
                                                hasSubLinks &&
                                                item.subLinks.some((sub) =>
                                                    isNavigationDestinationActive(sub.to, location.pathname)
                                                )
                                            const isPinned = navPrefs.pinnedIds.includes(key)

                                            const commonClasses = (active) =>
                                                `flex flex-1 min-w-0 items-center gap-x-2.5 min-h-9 px-3 py-1.5 text-xs font-medium rounded-xl transition-colors cursor-pointer ${
                                                    active
                                                        ? 'text-slate-900 bg-white shadow-xs font-semibold'
                                                        : 'text-white/75 hover:bg-white/10 hover:text-white'
                                                } ${sidebarHidden ? 'justify-center px-2' : 'justify-start'}`

                                            return (
                                                <li key={item.id} className='relative group rounded-xl'>
                                                    <div className='flex items-center gap-1'>
                                                        {hasSubLinks ? (
                                                            <button
                                                                type='button'
                                                                aria-expanded={isOpen}
                                                                aria-controls={`sidebar-group-${item.id}`}
                                                                onClick={(e) => toggleSubMenu(item.id, e)}
                                                                className={commonClasses(isChildActive)}
                                                            >
                                                                <item.icon width={18} height={18} aria-hidden='true' className='shrink-0' />
                                                                {!sidebarHidden && (
                                                                    <>
                                                                        <span className='flex-1 truncate text-left'>{item.title}</span>
                                                                        <ChevronDown
                                                                            size={15}
                                                                            className={`transition-transform duration-200 shrink-0 ${
                                                                                isOpen ? 'rotate-180' : ''
                                                                            }`}
                                                                        />
                                                                    </>
                                                                )}
                                                            </button>
                                                        ) : (
                                                            <NavLink
                                                                to={item.to}
                                                                onClick={handleLinkClick}
                                                                className={({ isActive }) => commonClasses(isActive)}
                                                            >
                                                                <item.icon width={18} height={18} aria-hidden='true' className='shrink-0' />
                                                                {!sidebarHidden && (
                                                                    <span className='flex-1 truncate text-left'>{item.title}</span>
                                                                )}
                                                            </NavLink>
                                                        )}

                                                        {!sidebarHidden && (
                                                            <button
                                                                type='button'
                                                                onClick={(e) => handleTogglePin(e, key)}
                                                                title={isPinned ? 'Unpin module' : 'Pin module to top'}
                                                                aria-label={isPinned ? `Unpin ${item.title}` : `Pin ${item.title}`}
                                                                className={`size-7 shrink-0 rounded-lg hover:bg-white/15 flex items-center justify-center transition-opacity cursor-pointer ${
                                                                    isPinned
                                                                        ? 'opacity-100 text-amber-400'
                                                                        : 'opacity-60 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 text-white/45 hover:text-white'
                                                                }`}
                                                            >
                                                                <Pin size={12} className={isPinned ? 'fill-amber-400 rotate-45' : ''} />
                                                            </button>
                                                        )}
                                                    </div>

                                                    {sidebarHidden && manuallyOpened !== item.id && (
                                                        <div className='absolute left-full top-1/2 -translate-y-1/2 pl-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50'>
                                                            <div className='bg-[#172033] text-white text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl border border-white/10'>
                                                                {item.title}
                                                            </div>
                                                        </div>
                                                    )}

                                                    {hasSubLinks && isOpen && !sidebarHidden && (
                                                        <ul id={`sidebar-group-${item.id}`} className='mt-1 flex flex-col gap-y-0.5 pl-3'>
                                                            {item.subLinks.map((sub, subIdx) => (
                                                                <li key={sub.to || subIdx}>
                                                                    <NavLink
                                                                        to={sub.to}
                                                                        onClick={handleLinkClick}
                                                                        className={({ isActive }) =>
                                                                            `flex min-h-8.5 items-center gap-x-2.5 rounded-lg px-2.5 py-1.5 pl-6 text-xs transition-colors ${
                                                                                isActive
                                                                                    ? 'bg-white/15 text-white font-semibold'
                                                                                    : 'text-white/65 hover:bg-white/5 hover:text-white'
                                                                            }`
                                                                        }
                                                                    >
                                                                        <sub.icon size={16} className='shrink-0' />
                                                                        <span className='truncate'>{sub.title}</span>
                                                                    </NavLink>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}

                                                    {hasSubLinks && sidebarHidden && manuallyOpened === item.id && (
                                                        <ul
                                                            id={`sidebar-group-${item.id}`}
                                                            style={{ top: `${flyoutTop}px` }}
                                                            className='fixed left-[98px] max-h-[calc(100vh-32px)] overflow-y-auto w-56 bg-[#172033] rounded-xl shadow-2xl py-2 px-2 flex flex-col gap-y-1 z-50 border border-white/15'
                                                        >
                                                            <li className='px-3 py-1.5 text-xs font-semibold text-white/60 border-b border-white/10 mb-1'>
                                                                {item.title}
                                                            </li>
                                                            {item.subLinks.map((sub, subIdx) => (
                                                                <li key={sub.to || subIdx}>
                                                                    <NavLink
                                                                        to={sub.to}
                                                                        onClick={() => {
                                                                            setOpenMenus({})
                                                                            setManuallyOpened(null)
                                                                        }}
                                                                        className={({ isActive }) =>
                                                                            `flex min-h-8.5 items-center gap-x-2.5 py-1.5 px-3 text-xs rounded-lg transition-colors whitespace-nowrap ${
                                                                                isActive
                                                                                    ? 'bg-white text-slate-900 font-semibold'
                                                                                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                                                                            }`
                                                                        }
                                                                    >
                                                                        <sub.icon size={15} />
                                                                        <span>{sub.title}</span>
                                                                    </NavLink>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </li>
                                            )
                                        })}
                                    </ul>
                                )}
                            </li>
                        )
                    })}
                </ul>
            </div>

            {/* School Brand Logo at Bottom */}
            <div className={`p-3 border-t border-white/10 shrink-0 ${sidebarHidden ? 'flex justify-center' : 'flex items-center gap-2'}`}>
                <img
                    src={sidebarHidden ? PORTAL_LOGO_ICON : PORTAL_LOGO}
                    alt={PORTAL_LOGO_ALT}
                    className={`h-7 object-contain ${sidebarHidden ? 'w-7' : 'max-w-[140px]'}`}
                />
            </div>
        </aside>
    )
}

export default CommonSidebar
