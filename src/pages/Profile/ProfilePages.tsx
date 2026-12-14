import React, { useState } from 'react';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { Avatar } from '../../components/Common/Avatar';
import { ChartCard } from '../../components/Common/ChartCard';
import { ActivityTimeline } from '../../components/Dashboard/ActivityTimeline';
import { useTheme } from '../../context/ThemeContext';
import { INITIAL_PROJECTS } from '../../data/dashboardData';

export const UserProfilePage: React.FC = () => {
  const { userProfile } = useTheme();

  return (
    <div className="space-y-6">
      <Breadcrumb title="Profile" breadcrumbItem="User Profile" parentTitle="Contacts" />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-4">
          <div className="skote-card overflow-hidden">
            <div className="bg-[#556ee6]/15 px-5 pb-10 pt-5">
              <h2 className="text-[15px] font-semibold text-[#556ee6]">Welcome Back, {userProfile.name}!</h2>
              <p className="text-[12.5px] text-[#556ee6]/85">Rudra Innovative · Member Profile</p>
            </div>
            <div className="px-5 pb-5">
              <div className="-mt-8 mb-3 inline-block rounded-full border-4 border-white bg-white dark:border-[#2a3042] dark:bg-[#2a3042]">
                <Avatar src={userProfile.avatar} name={userProfile.name} size="lg" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#495057] dark:text-[#eff2f7]">{userProfile.name}</h3>
              <p className="text-[13px] text-[#74788d]">{userProfile.role}</p>
              <div className="mt-4 space-y-2.5 border-t border-[#eff2f7] pt-4 text-[13px] dark:border-[#32394e]">
                <div className="flex justify-between">
                  <span className="text-[#74788d]">Email</span>
                  <span className="font-medium">{userProfile.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#74788d]">Phone</span>
                  <span className="font-medium tabular-nums">{userProfile.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#74788d]">Location</span>
                  <span className="font-medium">{userProfile.location}</span>
                </div>
              </div>
            </div>
          </div>

          <ActivityTimeline />
        </div>

        <div className="space-y-5 xl:col-span-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              { label: 'Completed Projects', value: '125' },
              { label: 'Active Tasks', value: '12' },
              { label: 'Total Revenue', value: '$36,524' },
            ].map((s) => (
              <div key={s.label} className="skote-card p-5">
                <p className="text-[12.5px] text-[#74788d]">{s.label}</p>
                <p className="mt-1.5 text-[20px] font-bold text-[#495057] tabular-nums dark:text-[#eff2f7]">{s.value}</p>
              </div>
            ))}
          </div>

          <ChartCard
            title="My Revenue Contribution"
            type="bar"
            height={280}
            series={[{ name: 'Revenue ($k)', data: [42, 56, 48, 64, 72, 68, 84] }]}
            options={{
              colors: ['#556ee6'],
              xaxis: { categories: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'] },
              dataLabels: { enabled: false },
            }}
          />

          <div className="skote-card p-5">
            <h3 className="mb-4 text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Assigned Projects</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-start text-[13px]">
                <thead>
                  <tr className="border-b border-[#eff2f7] text-[#74788d] dark:border-[#32394e]">
                    <th className="pb-2.5 text-start font-medium">Project</th>
                    <th className="pb-2.5 text-start font-medium">Due Date</th>
                    <th className="pb-2.5 text-end font-medium">Budget</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
                  {INITIAL_PROJECTS.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 font-medium">{p.name}</td>
                      <td className="py-3 text-[#74788d] tabular-nums">{p.dueDate}</td>
                      <td className="py-3 text-end font-semibold tabular-nums">${p.budget.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AccountSettingsPage: React.FC = () => {
  const { userProfile, updateUserProfile, addToast } = useTheme();
  const [name, setName] = useState(userProfile.name);
  const [role, setRole] = useState(userProfile.role);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);
  const [location, setLocation] = useState(userProfile.location);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name, role, email, phone, location });
    addToast('Profile Updated', 'Account settings saved and synced across the workspace.', 'success');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title="Account Settings" breadcrumbItem="Settings" parentTitle="Profile" />
      <form onSubmit={handleSubmit} className="skote-card max-w-2xl space-y-4 p-6 text-[13px]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="prof-name" className="block font-medium">Full Name</label>
            <input
              id="prof-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
            />
          </div>
          <div>
            <label htmlFor="prof-role" className="block font-medium">Role / Title</label>
            <input
              id="prof-role"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
            />
          </div>
          <div>
            <label htmlFor="prof-email" className="block font-medium">Email Address</label>
            <input
              id="prof-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
            />
          </div>
          <div>
            <label htmlFor="prof-phone" className="block font-medium">Phone</label>
            <input
              id="prof-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
            />
          </div>
        </div>
        <div>
          <label htmlFor="prof-loc" className="block font-medium">Location</label>
          <input
            id="prof-loc"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
          />
        </div>
        <button type="submit" className="rounded-md bg-[#556ee6] px-5 py-2 font-semibold text-white hover:bg-[#485ec4]">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export const UserActivityPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <Breadcrumb title="User Activity" breadcrumbItem="User Activity" parentTitle="Profile" />
      <ActivityTimeline />
    </div>
  );
};
