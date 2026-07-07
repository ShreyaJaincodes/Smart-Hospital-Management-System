import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { Card } from '../ui/Card';
import type { Patient } from '../../types';
import { DEPARTMENTS } from '../../utils/constants';

const COLORS = ['#10b981', '#14b8a6', '#6366f1', '#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444', '#ec4899'];

interface DashboardChartsProps {
  patients: Patient[];
}

export function DashboardCharts({ patients }: DashboardChartsProps) {
  const departmentData = DEPARTMENTS.map((dept) => ({
    name: dept.split(' ')[0],
    fullName: dept,
    count: patients.filter((p) => p.department === dept).length,
  })).filter((d) => d.count > 0);

  if (departmentData.length === 0) {
    DEPARTMENTS.slice(0, 4).forEach((dept) => {
      departmentData.push({ name: dept.split(' ')[0], fullName: dept, count: 0 });
    });
  }

  const statusData = [
    { name: 'Active', value: patients.filter((p) => p.status === 'active' || p.status === 'in-progress').length },
    { name: 'Waiting', value: patients.filter((p) => p.status === 'waiting').length },
    { name: 'Critical', value: patients.filter((p) => p.status === 'critical').length },
    { name: 'Discharged', value: patients.filter((p) => p.status === 'discharged' || p.status === 'completed').length },
  ].filter((d) => d.value > 0);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentYear = new Date().getFullYear();
  const admissionsData = months.map((month, i) => ({
    month,
    admissions: patients.filter((p) => {
      const d = new Date(p.created_at);
      return d.getMonth() === i && d.getFullYear() === currentYear;
    }).length,
  }));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card>
        <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
          Patients by Department
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={departmentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
              formatter={(value, _name, props) => [value, (props.payload as { fullName: string }).fullName]}
            />
            <Bar dataKey="count" fill="#10b981" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
          Monthly Admissions
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={admissionsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
            <Line type="monotone" dataKey="admissions" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card className="lg:col-span-2">
        <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
          Patient Status Distribution
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={statusData.length ? statusData : [{ name: 'No Data', value: 1 }]}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={4}
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {(statusData.length ? statusData : [{ name: 'No Data', value: 1 }]).map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
