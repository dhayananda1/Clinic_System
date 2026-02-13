
import React from 'react';
import { 
  Users, 
  CalendarClock, 
  DollarSign, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Mon', appointments: 12, revenue: 1200 },
  { name: 'Tue', appointments: 19, revenue: 2100 },
  { name: 'Wed', appointments: 15, revenue: 1500 },
  { name: 'Thu', appointments: 22, revenue: 3200 },
  { name: 'Fri', appointments: 30, revenue: 4500 },
  { name: 'Sat', appointments: 10, revenue: 1000 },
  { name: 'Sun', appointments: 5, revenue: 500 },
];

const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        {trend && (
          <div className={`flex items-center gap-1 mt-2 text-sm ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {trend > 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            <span>{Math.abs(trend)}% from last week</span>
          </div>
        )}
      </div>
      <div className={`${color} p-3 rounded-xl text-white`}>
        <Icon size={24} />
      </div>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Clinic Overview</h1>
          <p className="text-gray-500">Welcome back, Dr. Miller. Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-all font-medium">Export Report</button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-medium">New Appointment</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Patients" value="1,284" icon={Users} color="bg-blue-500" trend={12.5} />
        <StatCard title="Appointments Today" value="24" icon={CalendarClock} color="bg-purple-500" trend={-4.2} />
        <StatCard title="Monthly Revenue" value="$45,210" icon={DollarSign} color="bg-emerald-500" trend={18.1} />
        <StatCard title="Patient Satisfaction" value="98%" icon={TrendingUp} color="bg-amber-500" trend={2.3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-gray-900">Revenue Performance</h3>
            <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-2 py-1 focus:ring-2 focus:ring-indigo-500 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-lg text-gray-900 mb-6">Upcoming Appointments</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-all group">
                <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">
                  {['SJ', 'MC', 'ED', 'TW'][i-1]}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{['Sarah Johnson', 'Michael Chen', 'Emily Davis', 'Tom Wilson'][i-1]}</p>
                  <p className="text-xs text-gray-500">Dr. Smith • General Checkup</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{['09:00', '10:30', '14:15', '16:00'][i-1]}</p>
                  <p className="text-xs text-indigo-500">Confirmed</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-indigo-600 font-medium text-sm hover:underline">View Calendar</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
