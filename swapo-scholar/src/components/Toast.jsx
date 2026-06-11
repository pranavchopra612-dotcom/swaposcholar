import { HiCheckCircle, HiXCircle, HiInformationCircle } from 'react-icons/hi';
import { useApp } from '../context/AppContext';

const icons = {
  success: HiCheckCircle,
  error: HiXCircle,
  info: HiInformationCircle,
};

const colors = {
  success: 'bg-green-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
};

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const Icon = icons[toast.type] || HiInformationCircle;

  return (
    <div className="fixed bottom-6 right-6 z-[100] animate-slide-up">
      <div className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl text-white shadow-2xl ${colors[toast.type] || colors.info}`}>
        <Icon className="w-5 h-5" />
        <p className="text-sm font-medium">{toast.message}</p>
      </div>
    </div>
  );
}
