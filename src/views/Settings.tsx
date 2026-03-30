
import React, { useState } from 'react';
import { ICONS, MOCK_USER } from '../constants';
import { useTheme } from '../services/themeContext';
import { audioService } from '../services/audioService';
import { motion } from 'framer-motion';

const Settings: React.FC = () => {
  const { theme, toggleTheme, setTheme } = useTheme();
  const [profile, setProfile] = useState({
    name: MOCK_USER.name,
    id: 'KAB/2021/BSE/001',
    dept: 'Computing & IT',
    contact: '+256 770 123456'
  });

  const [notifications, setNotifications] = useState({
    sms: true,
    bookings: true,
    emergency: true
  });

  const [privacy, setPrivacy] = useState({
    tracking: true,
    analytics: false
  });

  const [regional, setRegional] = useState({
    lang: 'English',
    time: '12h'
  });

  const SettingRow = ({ label, sub, icon: Icon, color, active, onToggle, children }: any) => (
    <div className="flex items-center justify-between p-2">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color} bg-opacity-10 dark:bg-opacity-20`}>
          <Icon size={20} />
        </div>
        <div>
          <p className="font-bold text-slate-800 dark:text-white text-sm">{label}</p>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase tracking-tighter">{sub}</p>
        </div>
      </div>
      {children || (
        <button
          onClick={onToggle}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${active ? 'bg-green-600' : 'bg-slate-200 dark:bg-slate-700'}`}
        >
          <span className={`${active ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} />
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-sm border border-slate-100 dark:border-slate-800">
        <h1 className="text-3xl font-black text-slate-800 dark:text-white mb-2">System Control</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium">Manage your personal profile and transport preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Profile Card */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="mb-8">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 px-2">User Identity</h3>
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-4 border-white dark:border-slate-700 shadow-xl overflow-hidden">
                <img src={MOCK_USER.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div>
                <button className="text-[10px] font-black uppercase text-green-600 bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-lg">Change Photo</button>
                <p className="text-xl font-black text-slate-800 dark:text-white mt-1 uppercase tracking-tight">{profile.name}</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Student ID', key: 'id', icon: ICONS.FileText },
                { label: 'Department', key: 'dept', icon: ICONS.Users },
                { label: 'Contact', key: 'contact', icon: ICONS.Phone }
              ].map(field => (
                <div key={field.key} className="space-y-2">
                  <span className="text-[9px] font-black text-slate-400 uppercase ml-2">{field.label}</span>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600">
                      <field.icon size={16} />
                    </div>
                    <input
                      type="text"
                      value={(profile as any)[field.key]}
                      onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl py-3 pl-12 pr-4 text-sm font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:opacity-90 transition-all">Update Identity</button>
        </div>

        <div className="space-y-8">
          {/* Notifications Card */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 px-2">Communications</h3>
            <div className="space-y-4">
              <SettingRow
                label="SMS Alerts" sub="Bus arrival & emergency pings" icon={ICONS.Phone} color="text-blue-500"
                active={notifications.sms} onToggle={() => setNotifications({ ...notifications, sms: !notifications.sms })}
              />
              <SettingRow
                label="Booking Alerts" sub="Instant reservation confirmations" icon={ICONS.FileCheck} color="text-green-500"
                active={notifications.bookings} onToggle={() => setNotifications({ ...notifications, bookings: !notifications.bookings })}
              />
              <SettingRow
                label="Voice-Over" sub="Read logs and advice aloud" icon={ICONS.Sparkles} color="text-yellow-500"
                active={audioService.isEnabled()} onToggle={() => audioService.setEnabled(!audioService.isEnabled())}
              />
            </div>
          </div>

          {/* Privacy Card */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 px-2">Privacy & Security</h3>
            <div className="space-y-4">
              <SettingRow
                label="Live Journey Share" sub="Allow tracking during active trips" icon={ICONS.Map} color="text-purple-500"
                active={privacy.tracking} onToggle={() => setPrivacy({ ...privacy, tracking: !privacy.tracking })}
              />
              <SettingRow
                label="Telemetry" sub="Help improve campus logistics" icon={ICONS.History} color="text-slate-500"
                active={privacy.analytics} onToggle={() => setPrivacy({ ...privacy, analytics: !privacy.analytics })}
              />
            </div>
          </div>

          {/* Regional Card */}
          <div className="bg-slate-900 dark:bg-slate-950 p-8 rounded-[3rem] text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <ICONS.Settings size={80} />
            </div>
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 px-2 relative z-10">Regional</h3>
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm">System Language</p>
                  <p className="text-[10px] text-slate-500 uppercase font-black">App interface text</p>
                </div>
                <select
                  value={regional.lang}
                  onChange={(e) => setRegional({ ...regional, lang: e.target.value })}
                  className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-xs font-black uppercase outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option>English</option>
                  <option>Luganda</option>
                  <option>Runyankole</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm">Appearance Mode</p>
                  <p className="text-[10px] text-slate-500 uppercase font-black">Dark vs Light</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setTheme('light')}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${theme === 'light' ? 'bg-white text-slate-900' : 'bg-slate-800 text-slate-500'}`}
                  >
                    <ICONS.Sparkles size={14} />
                  </button>
                  <button
                    onClick={() => setTheme('dark')}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${theme === 'dark' ? 'bg-white text-slate-900' : 'bg-slate-800 text-slate-500'}`}
                  >
                    <ICONS.History size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Settings;
