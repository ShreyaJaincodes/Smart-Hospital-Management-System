import { useState, useEffect } from 'react';
import { HiOutlineHeart, HiOutlineUser } from 'react-icons/hi';
import { FaThermometerHalf } from 'react-icons/fa';
import { Card } from '../components/ui/Card';

export default function ScannerPage() {
  const [sensorA, setSensorA] = useState({ heart: 104, temp: 102.5 });
  const [sensorB, setSensorB] = useState({ heart: 72, temp: 98.6 });

  useEffect(() => {
    const timer = setInterval(() => {
      setSensorA({ heart: 100 + Math.floor(Math.random() * 15), temp: 102 + Math.random() });
      setSensorB({ heart: 70 + Math.floor(Math.random() * 10), temp: 98 + Math.random() });
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Patient Scanner</h1>
        <p className="text-sm text-slate-500">Automatic patient check-in using cameras and sensors</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-medium text-slate-900 dark:text-white">Camera Feed — Main Entrance</span>
            <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Live
            </span>
          </div>
          <div className="flex aspect-video items-center justify-center rounded-xl bg-slate-900">
            <div className="flex gap-12">
              <PatientScan name="Patient A" urgent sensor={sensorA} color="red" />
              <PatientScan name="Patient B" sensor={sensorB} color="emerald" />
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 font-medium text-slate-900 dark:text-white">Sensor Readings</h3>
          <div className="space-y-4">
            <SensorCard name="Patient A" sensor={sensorA} urgent />
            <SensorCard name="Patient B" sensor={sensorB} />
          </div>
        </Card>
      </div>
    </div>
  );
}

function PatientScan({
  name,
  sensor,
  color,
  urgent,
}: {
  name: string;
  sensor: { heart: number; temp: number };
  color: string;
  urgent?: boolean;
}) {
  const border = color === 'red' ? 'border-red-500' : 'border-emerald-500';
  const text = color === 'red' ? 'text-red-400' : 'text-emerald-400';

  return (
    <div className={`relative rounded-xl border-2 ${border} p-8`}>
      <HiOutlineUser className={`h-16 w-16 ${text}`} />
      <div className={`absolute -top-6 left-0 text-xs ${text}`}>{name}</div>
      {urgent && <div className="absolute -bottom-6 left-0 text-xs font-bold text-red-500">URGENT</div>}
      <div className="absolute -right-16 top-0 space-y-1 rounded bg-slate-900 px-2 py-1 text-xs">
        <div className={`flex items-center gap-1 ${text}`}>
          <HiOutlineHeart className="h-3 w-3" /> {sensor.heart}
        </div>
        <div className={`flex items-center gap-1 ${color === 'red' ? 'text-amber-400' : text}`}>
          <FaThermometerHalf className="h-3 w-3" /> {sensor.temp.toFixed(1)}°F
        </div>
      </div>
    </div>
  );
}

function SensorCard({
  name,
  sensor,
  urgent,
}: {
  name: string;
  sensor: { heart: number; temp: number };
  urgent?: boolean;
}) {
  return (
    <div className={`rounded-xl p-4 ${urgent ? 'bg-red-50 dark:bg-red-900/20' : 'bg-emerald-50 dark:bg-emerald-900/20'}`}>
      <div className="mb-2 flex items-center justify-between">
        <span className="font-medium text-slate-900 dark:text-white">{name}</span>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium text-white ${urgent ? 'bg-red-500' : 'bg-emerald-500'}`}>
          {urgent ? 'URGENT' : 'OK'}
        </span>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Heart Rate: <strong>{sensor.heart}</strong> bpm
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Temperature: <strong>{sensor.temp.toFixed(1)}°F</strong>
      </p>
    </div>
  );
}
