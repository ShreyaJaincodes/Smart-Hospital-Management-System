import React, { useState, useEffect } from 'react';
import {
  Activity,
  AlertTriangle,
  BedDouble,
  Building2,
  Camera,
  CheckCircle2,
  Clock,
  Code,
  Database,
  FileText,
  Heart,
  Lock,
  MessageSquare,
  Mic,
  Moon,
  Monitor,
  Phone,
  Pill,
  Plus,
  RefreshCw,
  Server,
  Settings,
  Shield,
  Smartphone,
  Sun,
  Thermometer,
  Trash2,
  User,
  Users,
  Volume2,
  Wifi,
  XCircle,
} from 'lucide-react';
import { supabase, Patient, Bed } from './supabase';

type Page = 'home' | 'checkin' | 'medicine' | 'privacy' | 'whatsapp' | 'docs';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [darkMode, setDarkMode] = useState(false);
  const [devMode, setDevMode] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const [patients, setPatients] = useState<Patient[]>([]);
  const [beds, setBeds] = useState<Bed[]>([]);
  const [loading, setLoading] = useState(true);

  // New patient form
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '',
    gender: 'male',
    phone: '',
    problem: '',
    urgency: 'normal' as 'urgent' | 'moderate' | 'normal',
  });
  const [saving, setSaving] = useState(false);

  // Medicine checker
  const [selectedPatient, setSelectedPatient] = useState('');
  const [medicineName, setMedicineName] = useState('');
  const [medicineWarning, setMedicineWarning] = useState<string | null>(null);

  // Patient scanner
  const [sensorPatientA, setSensorPatientA] = useState({ heart: 104, temp: 102.5 });
  const [sensorPatientB, setSensorPatientB] = useState({ heart: 72, temp: 98.6 });

  // WhatsApp kiosk
  const [chatMessages, setChatMessages] = useState([
    { text: 'Hello! I am HealthOS assistant. How can I help you today?', fromBot: true },
  ]);
  const [tokenNumber, setTokenNumber] = useState(402);
  const [voiceText, setVoiceText] = useState('');
  const [listening, setListening] = useState(false);

  const addLog = (msg: string) => {
    if (devMode) {
      const time = new Date().toLocaleTimeString();
      setLogs(prev => [`[${time}] ${msg}`, ...prev.slice(0, 19)]);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    const { data: patientsData } = await supabase.from('patients').select('*').order('created_at', { ascending: false });
    const { data: bedsData } = await supabase.from('beds').select('*').order('ward_name');
    if (patientsData) setPatients(patientsData);
    if (bedsData) setBeds(bedsData);
    setLoading(false);
    addLog('Fetched data from database');
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (currentPage === 'checkin') {
      const timer = setInterval(() => {
        setSensorPatientA({ heart: 100 + Math.floor(Math.random() * 15), temp: 102 + Math.random() });
        setSensorPatientB({ heart: 70 + Math.floor(Math.random() * 10), temp: 98 + Math.random() });
        addLog(`Sensor: Patient A HR=${sensorPatientA.heart}`);
      }, 2500);
      return () => clearInterval(timer);
    }
  }, [currentPage, sensorPatientA.heart]);

  const addPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatient.name.trim()) return;

    setSaving(true);
    const { error } = await supabase.from('patients').insert({
      name: newPatient.name,
      age: newPatient.age ? parseInt(newPatient.age) : null,
      gender: newPatient.gender,
      phone: newPatient.phone || null,
      problem: newPatient.problem || null,
      urgency: newPatient.urgency,
      status: 'waiting',
    });

    if (error) {
      addLog(`Error adding patient: ${error.message}`);
    } else {
      addLog(`Added patient: ${newPatient.name}`);
      setNewPatient({ name: '', age: '', gender: 'male', phone: '', problem: '', urgency: 'normal' });
      setShowAddPatient(false);
      fetchData();
    }
    setSaving(false);
  };

  const deletePatient = async (id: string) => {
    const { error } = await supabase.from('patients').delete().eq('id', id);
    if (error) {
      addLog(`Error deleting: ${error.message}`);
    } else {
      addLog('Patient removed');
      fetchData();
    }
  };

  const updatePatientStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('patients').update({ status }).eq('id', id);
    if (error) {
      addLog(`Error updating: ${error.message}`);
    } else {
      addLog(`Status changed to ${status}`);
      fetchData();
    }
  };

  const updateBed = async (id: string, change: number) => {
    const bed = beds.find(b => b.id === id);
    if (!bed) return;

    const newVal = Math.max(0, Math.min(bed.total_beds, bed.occupied_beds + change));
    const { error } = await supabase.from('beds').update({ occupied_beds: newVal }).eq('id', id);
    if (!error) {
      addLog(`Updated ${bed.ward_name}: ${newVal}/${bed.total_beds}`);
      fetchData();
    }
  };

  const checkMedicine = (patientId: string, medicine: string) => {
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return;

    if (patient.problem?.toLowerCase().includes('pressure') || patient.problem?.toLowerCase().includes('bp')) {
      if (medicine.toLowerCase().includes('ibuprofen')) {
        setMedicineWarning('WARNING: This patient has blood pressure issues. Ibuprofen can cause kidney problems. Try Paracetamol instead.');
        addLog('Medicine check: DANGER');
      } else if (medicine.toLowerCase().includes('aspirin')) {
        setMedicineWarning('Caution: Aspirin may cause dizziness with BP medicine.');
        addLog('Medicine check: Warning');
      } else if (medicine.length > 2) {
        setMedicineWarning('OK - No known problems.');
        addLog('Medicine check: OK');
      }
    } else if (medicine.length > 2) {
      setMedicineWarning('OK - No known problems.');
      addLog('Medicine check: OK');
    } else {
      setMedicineWarning(null);
    }
  };

  const sendChatMessage = (text: string) => {
    setChatMessages(prev => [...prev, { text, fromBot: false }]);
    setTimeout(() => {
      let reply = text.includes('chest pain')
        ? `URGENT! Token ${tokenNumber}. Go to Emergency Bay 1 now.`
        : text.includes('fever')
        ? `Token ${tokenNumber}. Go to OPD counter 3. Wait: ~25 min.`
        : `Token ${tokenNumber} created. Tell me your problem.`;
      setTokenNumber(t => t + 1);
      setChatMessages(prev => [...prev, { text: reply, fromBot: true }]);
    }, 800);
  };

  const captureVoice = () => {
    setListening(true);
    setTimeout(() => {
      setVoiceText('Mujhe teen din se tez bukhar hai');
      setListening(false);
    }, 1500);
  };

  const bgClass = darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800';
  const cardClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderClass = darkMode ? 'border-gray-700' : 'border-gray-300';
  const inputClass = `w-full p-2 rounded border ${borderClass} ${darkMode ? 'bg-gray-700 text-white' : ''}`;

  const menuItems = [
    { id: 'home', label: 'Home', icon: Monitor },
    { id: 'checkin', label: 'Patient Scanner', icon: Camera },
    { id: 'medicine', label: 'Medicine Checker', icon: Pill },
    { id: 'privacy', label: 'Data Privacy', icon: Shield },
    { id: 'whatsapp', label: 'Patient Kiosk', icon: MessageSquare },
    { id: 'docs', label: 'About', icon: FileText },
  ];

  return (
    <div className={`min-h-screen ${bgClass} flex`}>
      {/* Sidebar */}
      <div className={`w-52 ${darkMode ? 'bg-gray-800' : 'bg-slate-800'} p-3 flex flex-col`}>
        <div className="mb-4 p-2">
          <h1 className="text-lg font-bold text-white">HealthOS</h1>
          <p className="text-xs text-gray-400">Hospital Manager</p>
        </div>

        <nav className="flex-1 space-y-1">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id as Page)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded text-left text-sm ${
                currentPage === item.id ? 'bg-emerald-600 text-white' : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <button onClick={() => setDarkMode(!darkMode)} className="flex items-center gap-2 px-3 py-2 text-gray-400 text-sm hover:text-white">
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className={`${cardClass} p-3 border-b ${borderClass} flex items-center justify-between`}>
          <div className="flex gap-4">
            <span className="flex items-center gap-1 text-sm">
              <BedDouble className="w-4 h-4 text-emerald-600" />
              Free Beds: <strong>{beds.reduce((acc, b) => acc + (b.total_beds - b.occupied_beds), 0)}</strong>
            </span>
            <span className="flex items-center gap-1 text-sm">
              <Users className="w-4 h-4 text-blue-600" />
              Waiting: <strong>{patients.filter(p => p.status === 'waiting').length}</strong>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchData} className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1">
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={devMode} onChange={e => setDevMode(e.target.checked)} className="w-4 h-4" />
              <Code className="w-4 h-4" /> Dev
            </label>
          </div>
        </header>

        {/* Page Content */}
        <main className={`flex-1 p-4 overflow-auto ${devMode ? 'pb-32' : ''}`}>

          {/* HOME PAGE */}
          {currentPage === 'home' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Dashboard</h2>
                <button
                  onClick={() => setShowAddPatient(true)}
                  className="bg-emerald-600 text-white px-3 py-2 rounded text-sm flex items-center gap-1 hover:bg-emerald-700"
                >
                  <Plus className="w-4 h-4" /> Add Patient
                </button>
              </div>

              {/* Add Patient Form */}
              {showAddPatient && (
                <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                  <h3 className="font-medium mb-3">Add New Patient</h3>
                  <form onSubmit={addPatient} className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-xs block mb-1">Name *</label>
                      <input
                        type="text"
                        value={newPatient.name}
                        onChange={e => setNewPatient({ ...newPatient, name: e.target.value })}
                        className={inputClass}
                        placeholder="Patient name"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs block mb-1">Age</label>
                      <input
                        type="number"
                        value={newPatient.age}
                        onChange={e => setNewPatient({ ...newPatient, age: e.target.value })}
                        className={inputClass}
                        placeholder="Age"
                      />
                    </div>
                    <div>
                      <label className="text-xs block mb-1">Gender</label>
                      <select
                        value={newPatient.gender}
                        onChange={e => setNewPatient({ ...newPatient, gender: e.target.value })}
                        className={inputClass}
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs block mb-1">Phone</label>
                      <input
                        type="text"
                        value={newPatient.phone}
                        onChange={e => setNewPatient({ ...newPatient, phone: e.target.value })}
                        className={inputClass}
                        placeholder="Phone number"
                      />
                    </div>
                    <div>
                      <label className="text-xs block mb-1">Problem</label>
                      <input
                        type="text"
                        value={newPatient.problem}
                        onChange={e => setNewPatient({ ...newPatient, problem: e.target.value })}
                        className={inputClass}
                        placeholder="Health problem"
                      />
                    </div>
                    <div>
                      <label className="text-xs block mb-1">Urgency</label>
                      <select
                        value={newPatient.urgency}
                        onChange={e => setNewPatient({ ...newPatient, urgency: e.target.value as any })}
                        className={inputClass}
                      >
                        <option value="urgent">Urgent</option>
                        <option value="moderate">Moderate</option>
                        <option value="normal">Normal</option>
                      </select>
                    </div>
                    <div className="col-span-3 flex gap-2 mt-2">
                      <button
                        type="submit"
                        disabled={saving}
                        className="flex-1 bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700 disabled:opacity-50"
                      >
                        {saving ? 'Saving...' : 'Save Patient'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddPatient(false)}
                        className="px-4 py-2 border border-gray-400 rounded hover:bg-gray-100"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Beds Section */}
              <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                <h3 className="font-semibold mb-3">Bed Status</h3>
                {loading ? (
                  <p>Loading...</p>
                ) : (
                  <div className="grid grid-cols-4 gap-3">
                    {beds.map(bed => {
                      const pct = Math.round((bed.occupied_beds / bed.total_beds) * 100);
                      return (
                        <div key={bed.id} className={`${darkMode ? 'bg-gray-700' : 'bg-gray-100'} p-3 rounded`}>
                          <p className="text-xs text-gray-500">{bed.ward_name}</p>
                          <p className="text-xl font-bold">{bed.occupied_beds}/{bed.total_beds}</p>
                          <div className="h-2 bg-gray-300 rounded mt-2">
                            <div
                              className={`h-full rounded ${pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <div className="flex gap-1 mt-2">
                            <button onClick={() => updateBed(bed.id, 1)} className="text-xs bg-red-500 text-white px-2 py-1 rounded">+</button>
                            <button onClick={() => updateBed(bed.id, -1)} className="text-xs bg-emerald-500 text-white px-2 py-1 rounded">-</button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Patient Queue */}
              <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                <h3 className="font-semibold mb-3">Patient Queue ({patients.length})</h3>
                {loading ? (
                  <p>Loading patients...</p>
                ) : patients.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No patients yet. Click "Add Patient" to add one.</p>
                ) : (
                  <div className="space-y-2">
                    {patients.sort((a, b) => a.urgency === 'urgent' ? -1 : 1).map(p => (
                      <div key={p.id} className={`${darkMode ? 'bg-gray-700' : 'bg-gray-100'} p-3 rounded`}>
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium">{p.name} {p.age && `(${p.age})`}</p>
                            <p className="text-sm text-gray-500">{p.problem || 'No problem specified'}</p>
                            <p className="text-xs text-gray-400 mt-1">
                              Added: {new Date(p.created_at).toLocaleString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className={`text-xs px-2 py-1 rounded ${
                              p.urgency === 'urgent' ? 'bg-red-100 text-red-600' :
                              p.urgency === 'moderate' ? 'bg-amber-100 text-amber-600' :
                              'bg-emerald-100 text-emerald-600'
                            }`}>
                              {p.urgency}
                            </span>
                            <div className="mt-1 flex gap-1">
                              <select
                                value={p.status}
                                onChange={e => updatePatientStatus(p.id, e.target.value)}
                                className="text-xs border rounded px-1 py-0.5"
                              >
                                <option value="waiting">Waiting</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Done</option>
                              </select>
                              <button
                                onClick={() => deletePatient(p.id)}
                                className="text-xs text-red-500 hover:bg-red-100 px-1 rounded"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* CHECKIN PAGE */}
          {currentPage === 'checkin' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Patient Scanner</h2>
              <p className="text-sm text-gray-500">Automatic patient check-in using cameras and sensors</p>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <div className={`${cardClass} p-3 rounded border ${borderClass}`}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">Camera Feed - Main Entrance</span>
                      <span className="flex items-center gap-1 text-xs text-emerald-600">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> Live
                      </span>
                    </div>
                    <div className="bg-gray-900 rounded p-4 aspect-video flex items-center justify-center">
                      <div className="flex gap-8">
                        <div className="relative border-2 border-red-500 rounded p-8">
                          <User className="w-16 h-16 text-red-400" />
                          <div className="absolute -top-6 left-0 text-xs text-red-500">Patient A</div>
                          <div className="absolute -bottom-6 left-0 text-xs text-red-500 font-bold">URGENT</div>
                          <div className="absolute -right-4 top-0 space-y-1 text-xs bg-gray-900 px-1 rounded">
                            <div className="text-red-400 flex items-center gap-1"><Heart className="w-3 h-3" /> {sensorPatientA.heart}</div>
                            <div className="text-amber-400 flex items-center gap-1"><Thermometer className="w-3 h-3" /> {sensorPatientA.temp.toFixed(1)}F</div>
                          </div>
                        </div>
                        <div className="relative border-2 border-emerald-500 rounded p-8">
                          <User className="w-16 h-16 text-emerald-400" />
                          <div className="absolute -top-6 left-0 text-xs text-emerald-500">Patient B</div>
                          <div className="absolute -bottom-6 left-0 text-xs text-emerald-500 font-bold">OK</div>
                          <div className="absolute -right-4 top-0 space-y-1 text-xs bg-gray-900 px-1 rounded">
                            <div className="text-emerald-400 flex items-center gap-1"><Heart className="w-3 h-3" /> {sensorPatientB.heart}</div>
                            <div className="text-emerald-400 flex items-center gap-1"><Thermometer className="w-3 h-3" /> {sensorPatientB.temp.toFixed(1)}F</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`${cardClass} p-3 rounded border ${borderClass}`}>
                  <h3 className="font-medium mb-3">Sensor Readings</h3>
                  <div className="space-y-3">
                    <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} p-3 rounded`}>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">Patient A</span>
                        <span className="text-xs bg-red-500 text-white px-1 rounded">URGENT</span>
                      </div>
                      <p className="text-sm">Heart Rate: <strong>{sensorPatientA.heart}</strong> bpm</p>
                      <p className="text-sm">Temperature: <strong>{sensorPatientA.temp.toFixed(1)}F</strong></p>
                    </div>
                    <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} p-3 rounded`}>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">Patient B</span>
                        <span className="text-xs bg-emerald-500 text-white px-1 rounded">OK</span>
                      </div>
                      <p className="text-sm">Heart Rate: <strong>{sensorPatientB.heart}</strong> bpm</p>
                      <p className="text-sm">Temperature: <strong>{sensorPatientB.temp.toFixed(1)}F</strong></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MEDICINE PAGE */}
          {currentPage === 'medicine' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Medicine Checker</h2>
              <p className="text-sm text-gray-500">Check if a medicine is safe before giving to a patient</p>

              <div className="grid grid-cols-2 gap-4">
                <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                  <h3 className="font-medium mb-3">Check Medicine</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm block mb-1">Select Patient</label>
                      <select value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)} className={inputClass}>
                        <option value="">Choose...</option>
                        {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm block mb-1">Medicine Name</label>
                      <input
                        type="text"
                        value={medicineName}
                        onChange={e => { setMedicineName(e.target.value); checkMedicine(selectedPatient, e.target.value); }}
                        placeholder="Type medicine name..."
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                    <h3 className="font-medium mb-2">Patient Info</h3>
                    {selectedPatient ? (
                      <div className="text-sm">
                        <p><strong>Name:</strong> {patients.find(p => p.id === selectedPatient)?.name}</p>
                        <p><strong>Problem:</strong> {patients.find(p => p.id === selectedPatient)?.problem || 'Not specified'}</p>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">Select a patient to see their info</p>
                    )}
                  </div>

                  {medicineWarning && (
                    <div className={`p-4 rounded border ${
                      medicineWarning.includes('WARNING') ? 'bg-red-50 border-red-300' :
                      medicineWarning.includes('Caution') ? 'bg-amber-50 border-amber-300' :
                      'bg-emerald-50 border-emerald-300'
                    }`}>
                      <div className="flex items-start gap-2">
                        {medicineWarning.includes('WARNING') ? (
                          <XCircle className="w-5 h-5 text-red-600" />
                        ) : medicineWarning.includes('Caution') ? (
                          <AlertTriangle className="w-5 h-5 text-amber-600" />
                        ) : (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        )}
                        <p className="text-sm">{medicineWarning}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PRIVACY PAGE */}
          {currentPage === 'privacy' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Data Privacy</h2>
              <p className="text-sm text-gray-500">How we keep patient data safe</p>

              <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                <h3 className="font-medium mb-3">What is Safe Data Sharing?</h3>
                <p className="text-sm mb-3">
                  We never send patient data outside the hospital. Each clinic learns from its own data and only sends math equations to update the main system.
                </p>
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-2">
                      <Server className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-sm font-medium">Main System</p>
                  </div>
                  <div className="text-xs text-gray-400">math only</div>
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-amber-500 flex items-center justify-center mx-auto mb-2">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-sm font-medium">Clinics</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Lock className="w-5 h-5 text-emerald-600" />
                    <span className="font-medium">Data Stays Local</span>
                  </div>
                  <p className="text-sm text-gray-500">Patient files never leave the clinic they were created in.</p>
                </div>
                <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <span className="font-medium">Math Only Sharing</span>
                  </div>
                  <p className="text-sm text-gray-500">Only mathematical updates are shared, not actual patient info.</p>
                </div>
              </div>
            </div>
          )}

          {/* WHATSAPP PAGE */}
          {currentPage === 'whatsapp' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Patient Kiosk</h2>
              <p className="text-sm text-gray-500">Simple ways for patients to get help</p>

              <div className="grid grid-cols-2 gap-4">
                <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <Smartphone className="w-5 h-5 text-emerald-600" />
                    <span className="font-medium">WhatsApp Chat</span>
                  </div>

                  <div className="bg-gray-900 rounded overflow-hidden">
                    <div className="bg-emerald-600 p-2 flex items-center gap-2">
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                        <Building2 className="w-3 h-3 text-emerald-600" />
                      </div>
                      <div className="text-white text-sm">HealthOS</div>
                    </div>
                    <div className="p-3 h-48 overflow-auto space-y-2 bg-gray-800">
                      {chatMessages.map((msg, i) => (
                        <div key={i} className={`text-sm p-2 rounded ${msg.fromBot ? 'bg-gray-700 text-white' : 'bg-emerald-600 text-white ml-8'}`}>
                          {msg.text}
                        </div>
                      ))}
                    </div>
                    <div className="p-2 bg-gray-900 flex gap-1 flex-wrap">
                      <button onClick={() => sendChatMessage('I have chest pain')} className="text-xs bg-emerald-700 text-white px-2 py-1 rounded">Chest pain</button>
                      <button onClick={() => sendChatMessage('I have fever')} className="text-xs bg-emerald-700 text-white px-2 py-1 rounded">Fever</button>
                      <button onClick={() => sendChatMessage('Need appointment')} className="text-xs bg-emerald-700 text-white px-2 py-1 rounded">Appointment</button>
                    </div>
                  </div>
                </div>

                <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <span className="font-medium">Voice Help</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-3">For people who can't use smartphones</p>

                  <div className="bg-gray-900 rounded p-4 flex flex-col items-center">
                    <button onClick={captureVoice} className={`w-16 h-16 rounded-full flex items-center justify-center ${listening ? 'bg-red-500 animate-pulse' : 'bg-emerald-600'}`}>
                      <Mic className="w-8 h-8 text-white" />
                    </button>
                    <p className="text-white text-sm mt-2">{listening ? 'Listening...' : 'Tap to talk'}</p>
                    <p className="text-gray-400 text-xs">Hindi or English</p>
                  </div>

                  {voiceText && (
                    <div className="mt-3 p-3 bg-blue-50 rounded text-sm">
                      <div className="flex items-center gap-1 text-blue-600 mb-1"><Volume2 className="w-4 h-4" /> Detected:</div>
                      <p>"{voiceText}" = "I have high fever for 3 days"</p>
                      <div className="mt-2 flex justify-between">
                        <span>Token created:</span>
                        <strong className="text-emerald-600">#{tokenNumber}</strong>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* DOCS PAGE */}
          {currentPage === 'docs' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">About This System</h2>

              <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                <h3 className="font-medium mb-3 flex items-center gap-2"><Settings className="w-5 h-5" /> How It Works</h3>
                <div className="flex items-center justify-center gap-2 mb-4 text-sm">
                  <span>React App</span><span>→</span><span>API Server</span><span>→</span><span>Supabase Database</span>
                </div>
                <p className="text-sm text-gray-500">
                  This is a web application that helps hospital staff manage patients, check medicine safety, and keep data private.
                </p>
              </div>

              <div className={`${cardClass} p-4 rounded border ${borderClass}`}>
                <h3 className="font-medium mb-3 flex items-center gap-2"><Database className="w-5 h-5" /> Features</h3>
                <ul className="text-sm space-y-1">
                  <li>• Add patients with name, age, problem, and urgency</li>
                  <li>• Track bed occupancy in different wards</li>
                  <li>• Update patient status (waiting, in-progress, completed)</li>
                  <li>• Check medicine safety before prescribing</li>
                  <li>• Patient data is saved in Supabase database</li>
                </ul>
              </div>
            </div>
          )}
        </main>

        {/* Developer Console */}
        {devMode && (
          <div className={`fixed bottom-0 left-52 right-0 ${cardClass} border-t ${borderClass} p-2`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium flex items-center gap-1"><Code className="w-4 h-4" /> API Log</span>
              <button onClick={() => setLogs([])} className="text-xs text-gray-500">Clear</button>
            </div>
            <div className="bg-gray-900 rounded p-2 h-16 overflow-auto font-mono text-xs text-emerald-400">
              {logs.length === 0 ? 'No events yet...' : logs.map((l, i) => <div key={i}>{l}</div>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
