import { HiOutlineUsers, HiOutlineUserCircle, HiOutlineLogout, HiOutlineExclamation, HiOutlineUserGroup, HiOutlineCalendar } from 'react-icons/hi';
import { Card } from '../ui/Card';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  trend?: string;
}

function StatCard({ title, value, icon, color, trend }: StatCardProps) {
  return (
    <Card hover className="relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
          {trend && <p className="mt-1 text-xs text-emerald-600">{trend}</p>}
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
          {icon}
        </div>
      </div>
    </Card>
  );
}

interface DashboardStatsProps {
  totalPatients: number;
  activePatients: number;
  dischargedPatients: number;
  criticalPatients: number;
  totalDoctors: number;
  todayAppointments: number;
}

export function DashboardStats({
  totalPatients,
  activePatients,
  dischargedPatients,
  criticalPatients,
  totalDoctors,
  todayAppointments,
}: DashboardStatsProps) {
  const stats = [
    { title: 'Total Patients', value: totalPatients, icon: <HiOutlineUsers className="h-6 w-6 text-white" />, color: 'bg-gradient-to-br from-emerald-500 to-teal-600' },
    { title: 'Active Patients', value: activePatients, icon: <HiOutlineUserCircle className="h-6 w-6 text-white" />, color: 'bg-gradient-to-br from-teal-500 to-cyan-600' },
    { title: 'Discharged', value: dischargedPatients, icon: <HiOutlineLogout className="h-6 w-6 text-white" />, color: 'bg-gradient-to-br from-indigo-500 to-blue-600' },
    { title: 'Critical', value: criticalPatients, icon: <HiOutlineExclamation className="h-6 w-6 text-white" />, color: 'bg-gradient-to-br from-red-500 to-rose-600' },
    { title: 'Total Doctors', value: totalDoctors, icon: <HiOutlineUserGroup className="h-6 w-6 text-white" />, color: 'bg-gradient-to-br from-violet-500 to-purple-600' },
    { title: "Today's Appointments", value: todayAppointments, icon: <HiOutlineCalendar className="h-6 w-6 text-white" />, color: 'bg-gradient-to-br from-amber-500 to-orange-600' },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}
