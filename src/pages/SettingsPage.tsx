import { useState } from 'react';
import { HiOutlineUser, HiOutlineColorSwatch, HiOutlineBell, HiOutlineKey } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

type Tab = 'profile' | 'theme' | 'notifications' | 'account';

const tabs: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'profile', label: 'Profile', icon: HiOutlineUser },
  { id: 'theme', label: 'Theme', icon: HiOutlineColorSwatch },
  { id: 'notifications', label: 'Notifications', icon: HiOutlineBell },
  { id: 'account', label: 'Account', icon: HiOutlineKey },
];

export default function SettingsPage() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [fullName, setFullName] = useState((user?.user_metadata?.full_name as string) || '');
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(false);
  const [appointmentReminders, setAppointmentReminders] = useState(true);

  const handleSaveProfile = () => {
    toast.success('Profile settings saved');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-sm text-slate-500">Manage your account and preferences</p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="flex gap-2 overflow-x-auto lg:flex-col lg:w-56">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                activeTab === id
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-5 w-5" />
              {label}
            </button>
          ))}
        </div>

        <div className="flex-1">
          {activeTab === 'profile' && (
            <Card>
              <h3 className="mb-6 text-base font-semibold text-slate-900 dark:text-white">Profile Settings</h3>
              <div className="max-w-md space-y-4">
                <Input
                  id="fullName"
                  label="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <Input id="email" label="Email" value={user?.email || ''} disabled />
                <Button onClick={handleSaveProfile}>Save Changes</Button>
              </div>
            </Card>
          )}

          {activeTab === 'theme' && (
            <Card>
              <h3 className="mb-6 text-base font-semibold text-slate-900 dark:text-white">Theme Preferences</h3>
              <div className="grid grid-cols-2 gap-4 max-w-md">
                {(['light', 'dark'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setTheme(t);
                      toast.success(`Switched to ${t} mode`);
                    }}
                    className={`rounded-xl border-2 p-4 text-center transition-all ${
                      theme === t
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                        : 'border-slate-200 hover:border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    <div className={`mx-auto mb-2 h-12 w-12 rounded-lg ${t === 'light' ? 'bg-white border border-slate-200' : 'bg-slate-900'}`} />
                    <p className="text-sm font-medium capitalize text-slate-900 dark:text-white">{t} Mode</p>
                  </button>
                ))}
              </div>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <h3 className="mb-6 text-base font-semibold text-slate-900 dark:text-white">Notification Settings</h3>
              <div className="space-y-4 max-w-md">
                {[
                  { label: 'Email Notifications', desc: 'Receive updates via email', state: emailNotifs, set: setEmailNotifs },
                  { label: 'Push Notifications', desc: 'Browser push notifications', state: pushNotifs, set: setPushNotifs },
                  { label: 'Appointment Reminders', desc: 'Reminders for upcoming appointments', state: appointmentReminders, set: setAppointmentReminders },
                ].map(({ label, desc, state, set }) => (
                  <label key={label} className="flex items-center justify-between rounded-xl border border-slate-100 p-4 dark:border-slate-800">
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{label}</p>
                      <p className="text-xs text-slate-500">{desc}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={state}
                      onChange={(e) => set(e.target.checked)}
                      className="h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                  </label>
                ))}
                <Button onClick={() => toast.success('Notification preferences saved')}>Save Preferences</Button>
              </div>
            </Card>
          )}

          {activeTab === 'account' && (
            <Card>
              <h3 className="mb-6 text-base font-semibold text-slate-900 dark:text-white">Account Settings</h3>
              <div className="max-w-md space-y-4">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
                  <p className="text-xs text-slate-500">Account ID</p>
                  <p className="mt-1 font-mono text-sm text-slate-900 dark:text-white">{user?.id}</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
                  <p className="text-xs text-slate-500">Member Since</p>
                  <p className="mt-1 text-sm text-slate-900 dark:text-white">
                    {user?.created_at ? new Date(user.created_at).toLocaleDateString() : '—'}
                  </p>
                </div>
                <Button variant="outline" onClick={() => toast('Password reset email sent')}>
                  Change Password
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
