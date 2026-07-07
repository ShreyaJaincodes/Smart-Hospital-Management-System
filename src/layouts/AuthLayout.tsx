import { Outlet } from 'react-router-dom';
import { FaHospital } from 'react-icons/fa';

export function AuthLayout() {
  return (
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 flex-col justify-between bg-gradient-to-br from-emerald-600 via-teal-600 to-indigo-700 p-12 lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
            <FaHospital className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">MediCare</h1>
            <p className="text-emerald-100">Hospital Management System</p>
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-bold leading-tight text-white">
            Modern healthcare management for better patient outcomes
          </h2>
          <p className="mt-4 text-lg text-emerald-100">
            Streamline patient records, appointments, and hospital operations with our
            comprehensive dashboard.
          </p>
        </div>
        <p className="text-sm text-emerald-200/70">Trusted by healthcare professionals worldwide</p>
      </div>
      <div className="flex flex-1 items-center justify-center bg-slate-50 p-6 dark:bg-slate-950">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
