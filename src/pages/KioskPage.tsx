import { useState } from 'react';
import { HiOutlineMicrophone, HiOutlinePhone, HiOutlineVolumeUp } from 'react-icons/hi';
import { FaHospital } from 'react-icons/fa';
import { Card } from '../components/ui/Card';

export default function KioskPage() {
  const [messages, setMessages] = useState([
    { text: 'Hello! I am MediCare assistant. How can I help you today?', fromBot: true },
  ]);
  const [tokenNumber, setTokenNumber] = useState(402);
  const [voiceText, setVoiceText] = useState('');
  const [listening, setListening] = useState(false);

  const sendMessage = (text: string) => {
    setMessages((prev) => [...prev, { text, fromBot: false }]);
    setTimeout(() => {
      const reply = text.includes('chest pain')
        ? `URGENT! Token ${tokenNumber}. Go to Emergency Bay 1 now.`
        : text.includes('fever')
        ? `Token ${tokenNumber}. Go to OPD counter 3. Wait: ~25 min.`
        : `Token ${tokenNumber} created. Tell me your problem.`;
      setTokenNumber((t) => t + 1);
      setMessages((prev) => [...prev, { text: reply, fromBot: true }]);
    }, 800);
  };

  const captureVoice = () => {
    setListening(true);
    setTimeout(() => {
      setVoiceText('Mujhe teen din se tez bukhar hai');
      setListening(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Patient Kiosk</h1>
        <p className="text-sm text-slate-500">Self-service assistance for patients</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center gap-2">
            <HiOutlinePhone className="h-5 w-5 text-emerald-600" />
            <span className="font-medium text-slate-900 dark:text-white">WhatsApp Chat</span>
          </div>
          <div className="overflow-hidden rounded-xl bg-slate-900">
            <div className="flex items-center gap-2 bg-emerald-600 p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
                <FaHospital className="h-4 w-4 text-emerald-600" />
              </div>
              <span className="text-sm font-medium text-white">MediCare Hospital</span>
            </div>
            <div className="h-52 space-y-2 overflow-y-auto bg-slate-800 p-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-xl p-2.5 text-sm ${
                    msg.fromBot ? 'bg-slate-700 text-white' : 'ml-auto bg-emerald-600 text-white'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 bg-slate-900 p-3">
              {['Chest pain', 'Fever', 'Appointment'].map((label) => (
                <button
                  key={label}
                  onClick={() => sendMessage(`I have ${label.toLowerCase()}`)}
                  className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs text-white transition-colors hover:bg-emerald-600"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center gap-2">
            <HiOutlineMicrophone className="h-5 w-5 text-indigo-600" />
            <span className="font-medium text-slate-900 dark:text-white">Voice Help</span>
          </div>
          <p className="mb-4 text-xs text-slate-500">For patients who can't use smartphones</p>
          <div className="flex flex-col items-center rounded-xl bg-slate-900 p-8">
            <button
              onClick={captureVoice}
              className={`flex h-20 w-20 items-center justify-center rounded-full transition-all ${
                listening ? 'animate-pulse bg-red-500' : 'bg-gradient-to-br from-emerald-500 to-teal-600 hover:scale-105'
              }`}
            >
              <HiOutlineMicrophone className="h-10 w-10 text-white" />
            </button>
            <p className="mt-4 text-sm text-white">{listening ? 'Listening...' : 'Tap to talk'}</p>
            <p className="text-xs text-slate-400">Hindi or English</p>
          </div>
          {voiceText && (
            <div className="mt-4 rounded-xl bg-indigo-50 p-4 dark:bg-indigo-900/20">
              <div className="mb-1 flex items-center gap-1 text-indigo-600">
                <HiOutlineVolumeUp className="h-4 w-4" /> Detected:
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">"{voiceText}"</p>
              <p className="mt-2 text-sm">
                Token: <strong className="text-emerald-600">#{tokenNumber}</strong>
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
