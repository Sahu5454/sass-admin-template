import React, { useState } from 'react';
import { Calendar, CheckSquare, FolderKanban, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { ChartCard } from '../../components/Common/ChartCard';
import { INITIAL_PROJECTS } from '../../data/dashboardData';
import { useTheme } from '../../context/ThemeContext';

export const ProjectGridPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <Breadcrumb title="Projects Grid" breadcrumbItem="Project Grid" parentTitle="Projects" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {INITIAL_PROJECTS.map((p) => (
          <div key={p.id} className="skote-card flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#556ee6]/15 text-[#556ee6]">
                  <FolderKanban className="h-5 w-5" />
                </span>
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                    p.status === 'Completed'
                      ? 'bg-[#34c38f]/15 text-[#229a6f]'
                      : p.status === 'Delayed'
                        ? 'bg-[#f46a6a]/15 text-[#d94646]'
                        : 'bg-[#f1b44c]/15 text-[#c88a1e]'
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <Link
                to="/projects/overview"
                className="mt-4 block text-[15px] font-semibold text-[#495057] hover:text-[#556ee6] dark:text-[#eff2f7]"
              >
                {p.name}
              </Link>
              <p className="mt-1 text-[12.5px] text-[#74788d] dark:text-[#a6b0cf]">{p.description}</p>
            </div>

            <div className="mt-5">
              <div className="mb-1.5 flex justify-between text-[12px] tabular-nums">
                <span className="text-[#74788d]">Progress</span>
                <span className="font-semibold text-[#495057] dark:text-[#eff2f7]">{p.progress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#eff2f7] dark:bg-[#32394e]">
                <div className="h-full rounded-full bg-[#556ee6]" style={{ width: `${p.progress}%` }} />
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#eff2f7] pt-3 text-[12px] text-[#74788d] dark:border-[#32394e]">
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Calendar className="h-3.5 w-3.5" /> {p.dueDate}
                </span>
                <span className="font-semibold text-[#495057] tabular-nums dark:text-[#eff2f7]">
                  ${p.budget.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ProjectListPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <Breadcrumb title="Projects List" breadcrumbItem="Project List" parentTitle="Projects" />
      <div className="skote-card overflow-x-auto p-5">
        <table className="w-full min-w-[640px] text-start text-[13px]">
          <thead>
            <tr className="border-b border-[#eff2f7] bg-[#f8f8fb] dark:border-[#32394e] dark:bg-[#222736]">
              <th className="px-3.5 py-2.5 text-start font-semibold">Project</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Client</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Due Date</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Status</th>
              <th className="px-3.5 py-2.5 text-end font-semibold">Progress</th>
              <th className="px-3.5 py-2.5 text-end font-semibold">Budget</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
            {INITIAL_PROJECTS.map((p) => (
              <tr key={p.id}>
                <td className="px-3.5 py-3 font-semibold text-[#495057] dark:text-[#eff2f7]">
                  <Link to="/projects/overview" className="hover:text-[#556ee6]">
                    {p.name}
                  </Link>
                </td>
                <td className="px-3.5 py-3 text-[#74788d]">{p.client}</td>
                <td className="px-3.5 py-3 text-[#74788d] tabular-nums">{p.dueDate}</td>
                <td className="px-3.5 py-3">
                  <span className="rounded bg-[#556ee6]/15 px-2 py-0.5 text-[11px] font-semibold text-[#556ee6]">
                    {p.status}
                  </span>
                </td>
                <td className="px-3.5 py-3 text-end font-semibold tabular-nums">{p.progress}%</td>
                <td className="px-3.5 py-3 text-end font-semibold tabular-nums">${p.budget.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const ProjectOverviewPage: React.FC = () => {
  const project = INITIAL_PROJECTS[0];
  return (
    <div className="space-y-6">
      <Breadcrumb title="Project Overview" breadcrumbItem="Project Overview" parentTitle="Projects" />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="skote-card p-6 xl:col-span-8">
          <h2 className="text-[18px] font-bold text-[#495057] dark:text-[#eff2f7]">{project.name}</h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#74788d] dark:text-[#a6b0cf]">
            {project.description} Built with strict design token alignment across vertical/horizontal layouts,
            accessible form states, and responsive grid breakpoints.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#eff2f7] pt-4 sm:grid-cols-4 dark:border-[#32394e]">
            <div>
              <p className="text-[12px] text-[#74788d]">Client</p>
              <p className="font-semibold">{project.client}</p>
            </div>
            <div>
              <p className="text-[12px] text-[#74788d]">Start Date</p>
              <p className="font-semibold tabular-nums">08 Sep, 2026</p>
            </div>
            <div>
              <p className="text-[12px] text-[#74788d]">Due Date</p>
              <p className="font-semibold tabular-nums">{project.dueDate}</p>
            </div>
            <div>
              <p className="text-[12px] text-[#74788d]">Budget</p>
              <p className="font-semibold text-[#556ee6] tabular-nums">${project.budget.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4">
          <ChartCard
            title="Sprint Velocity"
            type="bar"
            height={230}
            series={[{ name: 'Story Points', data: [24, 32, 28, 38, 42, 46] }]}
            options={{
              colors: ['#556ee6'],
              xaxis: { categories: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'] },
              dataLabels: { enabled: false },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const ProjectTasksPage: React.FC = () => {
  const { addToast } = useTheme();
  const [tasks, setTasks] = useState([
    { id: 't1', title: 'Audit contrast in Dark Mode cards', group: 'Upcoming', due: '16 Oct', done: false },
    { id: 't2', title: 'Finalize ApexCharts tooltip formatter', group: 'In Progress', due: '18 Oct', done: false },
    { id: 't3', title: 'Publish responsive sidebar navigation', group: 'Completed', due: '10 Oct', done: true },
  ]);
  const [newTask, setNewTask] = useState('');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((prev) => [
      { id: `t-${Date.now()}`, title: newTask.trim(), group: 'Upcoming', due: '22 Oct', done: false },
      ...prev,
    ]);
    setNewTask('');
    addToast('Task Added', 'New task added to project checklist.', 'success');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title="Tasks List" breadcrumbItem="Tasks" parentTitle="Projects" />
      <div className="skote-card p-5">
        <form onSubmit={addTask} className="mb-5 flex gap-2">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add new task..."
            className="h-9 flex-1 rounded-md border border-[#ced4da] px-3 text-[13px] dark:border-[#32394e] dark:bg-[#222736]"
          />
          <button type="submit" className="inline-flex items-center gap-1 rounded-md bg-[#556ee6] px-4 text-[13px] font-medium text-white">
            <Plus className="h-4 w-4" /> Add Task
          </button>
        </form>

        <div className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
          {tasks.map((t) => (
            <label key={t.id} className="flex cursor-pointer items-center justify-between py-3">
              <span className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => setTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
                  className="h-4 w-4 accent-[#556ee6]"
                />
                <span className={`font-medium ${t.done ? 'line-through opacity-60' : ''}`}>{t.title}</span>
              </span>
              <span className="flex items-center gap-2 text-[12px] text-[#74788d] tabular-nums">
                <CheckSquare className="h-3.5 w-3.5" />
                {t.group} · {t.due}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};
