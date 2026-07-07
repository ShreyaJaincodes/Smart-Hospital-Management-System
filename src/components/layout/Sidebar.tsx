import { NavLink } from 'react-router-dom';
import {
  HiOutlineViewGrid,
  HiOutlineUserGroup,
  HiOutlineDocumentReport,
  HiOutlineCog,
  HiOutlineCamera,
  HiOutlineBeaker,
  HiOutlineShieldCheck,
  HiOutlineChatAlt2,
  HiOutlineHeart,
} from 'react-icons/hi';
import { FaHospital } from 'react-icons/fa';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: HiOutlineViewGrid },
  { to: '/patients', label: 'Patients', icon: HiOutlineUserGroup },
  { to: '/reports', label: 'Reports', icon: HiOutlineDocumentReport },
  { to: '/scanner', label: 'Patient Scanner', icon: HiOutlineCamera },
  { to: '/medicine', label: 'Medicine Checker', icon: HiOutlineBeaker },
  { to: '/privacy', label: 'Data Privacy', icon: HiOutlineShieldCheck },
  { to: '/kiosk', label: 'Patient Kiosk', icon: HiOutlineChatAlt2 },
  { to: '/settings', label: 'Settings', icon: HiOutlineCog },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/30">
            <FaHospital className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">MediCare</h1>
            <p className="text-xs text-slate-400">Hospital Management</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600/90 to-teal-600/90 text-white shadow-lg shadow-emerald-500/20'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-3">
            <HiOutlineHeart className="h-5 w-5 text-emerald-400" />
            <div>
              <p className="text-xs font-medium text-white">Care First</p>
              <p className="text-xs text-slate-500">Always putting patients first</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
