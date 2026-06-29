import { HiOutlineLockClosed, HiOutlineShieldCheck } from 'react-icons/hi';
import { FaServer, FaHospital } from 'react-icons/fa';
import { Card } from '../components/ui/Card';

export default function PrivacyPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Data Privacy</h1>
        <p className="text-sm text-slate-500">How we keep patient data safe and secure</p>
      </div>

      <Card>
        <h3 className="mb-3 font-medium text-slate-900 dark:text-white">What is Safe Data Sharing?</h3>
        <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          We never send patient data outside the hospital. Each clinic learns from its own data and only
          sends mathematical updates to the main system — never raw patient information.
        </p>
        <div className="flex items-center justify-center gap-6">
          <div className="text-center">
            <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600">
              <FaServer className="h-8 w-8 text-white" />
            </div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">Main System</p>
          </div>
          <span className="text-xs text-slate-400">encrypted math only</span>
          <div className="text-center">
            <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600">
              <FaHospital className="h-8 w-8 text-white" />
            </div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">Clinics</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card hover>
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30">
              <HiOutlineLockClosed className="h-5 w-5 text-emerald-600" />
            </div>
            <span className="font-medium text-slate-900 dark:text-white">Data Stays Local</span>
          </div>
          <p className="text-sm text-slate-500">Patient files never leave the clinic they were created in.</p>
        </Card>
        <Card hover>
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-900/30">
              <HiOutlineShieldCheck className="h-5 w-5 text-indigo-600" />
            </div>
            <span className="font-medium text-slate-900 dark:text-white">Encrypted Sharing</span>
          </div>
          <p className="text-sm text-slate-500">Only mathematical model updates are shared, not actual patient info.</p>
        </Card>
      </div>
    </div>
  );
}
