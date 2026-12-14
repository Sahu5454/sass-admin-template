import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar as CalendarIcon,
  File,
  Folder,
  Inbox,
  Mail,
  MessageSquare,
  Plus,
  Send,
  Star,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { Avatar } from '../../components/Common/Avatar';
import { Modal } from '../../components/Common/Modal';
import { ChartCard } from '../../components/Common/ChartCard';
import { INITIAL_CHAT_THREADS, INITIAL_EMAILS, INITIAL_KANBAN_TASKS } from '../../data/dashboardData';
import { moveKanbanTask } from '../../utils/dashboardLogic';
import type { ChatThread, EmailMessage, KanbanTask } from '../../types/skote';
import { useTheme } from '../../context/ThemeContext';

/* 1. CALENDAR */
export const CalendarPage: React.FC = () => {
  const { addToast } = useTheme();
  const [events, setEvents] = useState([
    { id: 'ev1', day: 6, title: 'Q4 Design Review', category: 'primary' },
    { id: 'ev2', day: 12, title: 'Product Sprint Demo', category: 'success' },
    { id: 'ev3', day: 18, title: 'Client Billing Sync', category: 'warning' },
    { id: 'ev4', day: 24, title: 'Release v2.4 Freeze', category: 'danger' },
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDay, setNewDay] = useState('15');
  const [newCat, setNewCat] = useState('primary');

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const badgeStyle = (cat: string) => {
    if (cat === 'success') return 'bg-[#34c38f] text-white';
    if (cat === 'warning') return 'bg-[#f1b44c] text-white';
    if (cat === 'danger') return 'bg-[#f46a6a] text-white';
    return 'bg-[#556ee6] text-white';
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setEvents((prev) => [
      ...prev,
      { id: `ev-${Date.now()}`, day: Math.min(31, Math.max(1, Number(newDay) || 1)), title: newTitle.trim(), category: newCat },
    ]);
    setNewTitle('');
    setModalOpen(false);
    addToast('Event Added', 'Calendar event scheduled.', 'success');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Calendar"
        breadcrumbItem="Calendar"
        parentTitle="Apps"
        actions={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#556ee6] px-3.5 py-2 text-[12.5px] font-medium text-white hover:bg-[#485ec4]"
          >
            <Plus className="h-4 w-4" />
            <span>Create Event</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="skote-card p-5 xl:col-span-3">
          <h3 className="mb-3 text-[14px] font-semibold text-[#495057] dark:text-[#eff2f7]">Upcoming Events</h3>
          <div className="space-y-2.5">
            {events.map((ev) => (
              <div key={ev.id} className={`flex items-center justify-between rounded-md px-3 py-2 text-[12.5px] font-medium ${badgeStyle(ev.category)}`}>
                <span className="truncate">{ev.title}</span>
                <span className="ml-2 shrink-0 text-[11px] opacity-90 tabular-nums">Oct {ev.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="skote-card p-5 xl:col-span-9">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">
              <CalendarIcon className="h-4 w-4 text-[#556ee6]" />
              <span>October 2026</span>
            </h2>
          </div>

          <div className="grid grid-cols-7 gap-px overflow-hidden rounded-md border border-[#eff2f7] bg-[#eff2f7] dark:border-[#32394e] dark:bg-[#32394e]">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="bg-[#f8f8fb] py-2 text-center text-[12px] font-semibold text-[#74788d] dark:bg-[#222736]">
                {d}
              </div>
            ))}
            {days.map((day) => {
              const dayEvents = events.filter((e) => e.day === day);
              return (
                <div
                  key={day}
                  className="min-h-[82px] bg-white p-2 dark:bg-[#2a3042]"
                >
                  <div className="text-end text-[12px] font-medium text-[#74788d] tabular-nums dark:text-[#a6b0cf]">
                    {day}
                  </div>
                  <div className="mt-1 space-y-1">
                    {dayEvents.map((ev) => (
                      <div key={ev.id} className={`truncate rounded px-1.5 py-0.5 text-[11px] font-medium ${badgeStyle(ev.category)}`}>
                        {ev.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Schedule New Event">
        <form onSubmit={handleAddEvent} className="space-y-4 text-[13px]">
          <div>
            <label htmlFor="ev-title" className="block font-medium text-[#495057] dark:text-[#eff2f7]">Event Title</label>
            <input
              id="ev-title"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Quarterly Board Sync"
              className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="ev-day" className="block font-medium text-[#495057] dark:text-[#eff2f7]">October Day (1-31)</label>
              <input
                id="ev-day"
                type="number"
                min={1}
                max={31}
                value={newDay}
                onChange={(e) => setNewDay(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
              />
            </div>
            <div>
              <label htmlFor="ev-cat" className="block font-medium text-[#495057] dark:text-[#eff2f7]">Color Label</label>
              <select
                id="ev-cat"
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
              >
                <option value="primary">Primary Blue</option>
                <option value="success">Success Green</option>
                <option value="warning">Warning Amber</option>
                <option value="danger">Danger Red</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-md border border-[#ced4da] px-4 py-2 dark:border-[#32394e]">
              Cancel
            </button>
            <button type="submit" className="rounded-md bg-[#556ee6] px-4 py-2 font-medium text-white hover:bg-[#485ec4]">
              Save Event
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

/* 2. CHAT */
export const ChatPage: React.FC = () => {
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_CHAT_THREADS);
  const [activeId, setActiveId] = useState(INITIAL_CHAT_THREADS[0].id);
  const [draft, setDraft] = useState('');

  const activeThread = threads.find((t) => t.id === activeId) ?? threads[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const msg = {
      id: `m-${Date.now()}`,
      sender: 'me' as const,
      text: draft.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setThreads((prev) =>
      prev.map((t) => (t.id === activeThread.id ? { ...t, messages: [...t.messages, msg], unread: 0 } : t))
    );
    setDraft('');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title="Chat" breadcrumbItem="Chat" parentTitle="Apps" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Chat List */}
        <div className="skote-card flex flex-col p-4 lg:col-span-4 xl:col-span-3">
          <h3 className="mb-3 text-[14px] font-semibold text-[#495057] dark:text-[#eff2f7]">Recent Conversations</h3>
          <div className="space-y-1.5">
            {threads.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveId(t.id);
                  setThreads((prev) => prev.map((x) => (x.id === t.id ? { ...x, unread: 0 } : x)));
                }}
                className={`flex w-full items-center gap-3 rounded-md p-2.5 text-start transition-colors ${
                  t.id === activeThread.id
                    ? 'bg-[#556ee6]/10 text-[#556ee6]'
                    : 'hover:bg-[#f8f8fb] dark:hover:bg-[#32394e]/50'
                }`}
              >
                <Avatar src={t.avatar} name={t.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-semibold text-[#495057] dark:text-[#eff2f7]">{t.name}</p>
                    {t.unread > 0 && (
                      <span className="rounded-full bg-[#556ee6] px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                        {t.unread}
                      </span>
                    )}
                  </div>
                  <p className="truncate text-[12px] text-[#74788d] dark:text-[#a6b0cf]">
                    {t.messages[t.messages.length - 1]?.text}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Conversation Area */}
        <div className="skote-card flex h-[540px] flex-col lg:col-span-8 xl:col-span-6">
          <div className="flex items-center justify-between border-b border-[#eff2f7] px-5 py-3.5 dark:border-[#32394e]">
            <div className="flex items-center gap-3">
              <Avatar src={activeThread.avatar} name={activeThread.name} size="sm" />
              <div>
                <p className="text-[14px] font-semibold text-[#495057] dark:text-[#eff2f7]">{activeThread.name}</p>
                <p className="text-[11.5px] text-[#34c38f]">{activeThread.lastSeen}</p>
              </div>
            </div>
            <MessageSquare className="h-4 w-4 text-[#74788d]" />
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-5 skote-scroll">
            {activeThread.messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[78%] rounded-lg px-4 py-2.5 text-[13px] ${
                    m.sender === 'me'
                      ? 'bg-[#556ee6] text-white'
                      : 'bg-[#f8f8fb] text-[#495057] dark:bg-[#222736] dark:text-[#eff2f7]'
                  }`}
                >
                  <p>{m.text}</p>
                  <p className={`mt-1 text-[10.5px] tabular-nums ${m.sender === 'me' ? 'text-white/75' : 'text-[#74788d]'}`}>
                    {m.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-[#eff2f7] p-3.5 dark:border-[#32394e]">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Enter Message..."
              aria-label="Chat message"
              className="h-9 flex-1 rounded-full border border-[#ced4da] bg-[#f8f8fb] px-4 text-[13px] outline-none focus:border-[#556ee6] dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
            />
            <button
              type="submit"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#556ee6] px-4 text-[12.5px] font-medium text-white hover:bg-[#485ec4]"
            >
              <span>Send</span>
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>

        {/* User Profile Panel */}
        <div className="skote-card hidden flex-col items-center p-5 text-center xl:col-span-3 xl:flex">
          <Avatar src={activeThread.avatar} name={activeThread.name} size="xl" />
          <h3 className="mt-3 text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">{activeThread.name}</h3>
          <p className="text-[12.5px] text-[#74788d] dark:text-[#a6b0cf]">{activeThread.role}</p>
          <div className="mt-5 w-full space-y-3 border-t border-[#eff2f7] pt-4 text-start text-[12.5px] dark:border-[#32394e]">
            <div className="flex justify-between">
              <span className="text-[#74788d]">Status</span>
              <span className="font-medium text-[#34c38f]">{activeThread.online ? 'Online' : 'Away'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#74788d]">Department</span>
              <span className="font-medium text-[#495057] dark:text-[#eff2f7]">Core Product</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#74788d]">Timezone</span>
              <span className="font-medium text-[#495057] dark:text-[#eff2f7]">PST (UTC-8)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 3. EMAIL INBOX */
export const EmailInboxPage: React.FC = () => {
  const { addToast, userProfile } = useTheme();
  const [emails, setEmails] = useState<EmailMessage[]>(INITIAL_EMAILS);
  const [folder, setFolder] = useState<'inbox' | 'starred' | 'sent'>('inbox');
  const [selectedId, setSelectedId] = useState<string | null>(INITIAL_EMAILS[0].id);
  const [composeOpen, setComposeOpen] = useState(false);
  const [toEmail, setToEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const visibleEmails = emails.filter((em) =>
    folder === 'starred' ? em.starred : em.folder === folder
  );
  const selectedEmail = emails.find((e) => e.id === selectedId);

  const handleComposeSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!toEmail.trim() || !subject.trim()) return;
    const sent: EmailMessage = {
      id: `em-${Date.now()}`,
      from: userProfile.name,
      email: toEmail.trim(),
      subject: subject.trim(),
      preview: body.slice(0, 60),
      body,
      date: 'Just now',
      folder: 'sent',
      read: true,
      starred: false,
    };
    setEmails((prev) => [sent, ...prev]);
    setComposeOpen(false);
    setToEmail('');
    setSubject('');
    setBody('');
    addToast('Email Sent', `Message sent to ${sent.email}.`, 'success');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title="Email Inbox" breadcrumbItem="Inbox" parentTitle="Email" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="skote-card p-4 lg:col-span-3">
          <button
            type="button"
            onClick={() => setComposeOpen(true)}
            className="mb-4 flex w-full items-center justify-center gap-2 rounded-md bg-[#f46a6a] py-2 text-[13px] font-semibold text-white hover:bg-[#dc5757]"
          >
            <Mail className="h-4 w-4" />
            <span>Compose</span>
          </button>

          <div className="space-y-1 text-[13px]">
            {[
              { id: 'inbox' as const, label: 'Inbox', Icon: Inbox },
              { id: 'starred' as const, label: 'Starred', Icon: Star },
              { id: 'sent' as const, label: 'Sent Mail', Icon: Send },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setFolder(id)}
                className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-start ${
                  folder === id
                    ? 'bg-[#556ee6]/10 font-semibold text-[#556ee6]'
                    : 'text-[#495057] hover:bg-[#f8f8fb] dark:text-[#a6b0cf] dark:hover:bg-[#32394e]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="skote-card overflow-hidden lg:col-span-9">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="divide-y divide-[#eff2f7] border-b border-[#eff2f7] md:col-span-5 md:border-b-0 md:border-e dark:divide-[#32394e] dark:border-[#32394e]">
              {visibleEmails.length === 0 ? (
                <p className="p-6 text-center text-[13px] text-[#74788d]">No messages in this folder.</p>
              ) : (
                visibleEmails.map((em) => (
                  <button
                    key={em.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(em.id);
                      setEmails((prev) => prev.map((x) => (x.id === em.id ? { ...x, read: true } : x)));
                    }}
                    className={`block w-full p-4 text-start transition-colors hover:bg-[#f8f8fb] dark:hover:bg-[#32394e]/40 ${
                      selectedId === em.id ? 'bg-[#556ee6]/[0.06]' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[13px] ${!em.read ? 'font-bold text-[#495057] dark:text-white' : 'font-medium text-[#495057] dark:text-[#eff2f7]'}`}>
                        {em.from}
                      </span>
                      <span className="text-[11px] text-[#74788d] tabular-nums">{em.date}</span>
                    </div>
                    <p className="mt-1 truncate text-[12.5px] font-medium text-[#556ee6]">{em.subject}</p>
                    <p className="mt-0.5 truncate text-[12px] text-[#74788d]">{em.preview}</p>
                  </button>
                ))
              )}
            </div>

            <div className="p-5 md:col-span-7">
              {selectedEmail ? (
                <div>
                  <div className="flex items-start justify-between gap-3 border-b border-[#eff2f7] pb-4 dark:border-[#32394e]">
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#495057] dark:text-[#eff2f7]">
                        {selectedEmail.subject}
                      </h3>
                      <p className="mt-1 text-[12.5px] text-[#74788d]">
                        From: {selectedEmail.from} &lt;{selectedEmail.email}&gt;
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setEmails((prev) =>
                          prev.map((x) => (x.id === selectedEmail.id ? { ...x, starred: !x.starred } : x))
                        )
                      }
                      aria-label="Toggle star"
                      className={`rounded p-1.5 ${selectedEmail.starred ? 'text-[#f1b44c]' : 'text-[#74788d]'}`}
                    >
                      <Star className="h-4 w-4 fill-current" />
                    </button>
                  </div>
                  <div className="mt-4 whitespace-pre-line text-[13.5px] leading-relaxed text-[#495057] dark:text-[#eff2f7]">
                    {selectedEmail.body}
                  </div>
                </div>
              ) : (
                <p className="py-12 text-center text-[13px] text-[#74788d]">Select an email to read.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <Modal open={composeOpen} onClose={() => setComposeOpen(false)} title="New Message">
        <form onSubmit={handleComposeSend} className="space-y-3.5 text-[13px]">
          <input
            type="email"
            required
            placeholder="To (e.g. client@company.com)"
            value={toEmail}
            onChange={(e) => setToEmail(e.target.value)}
            className="w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
          />
          <input
            type="text"
            required
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
          />
          <textarea
            rows={5}
            placeholder="Write your message..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setComposeOpen(false)} className="rounded-md border border-[#ced4da] px-4 py-2 dark:border-[#32394e]">
              Cancel
            </button>
            <button type="submit" className="rounded-md bg-[#556ee6] px-4 py-2 font-medium text-white hover:bg-[#485ec4]">
              Send Email
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

/* 4. KANBAN BOARD */
export const KanbanPage: React.FC = () => {
  const { addToast, userProfile } = useTheme();
  const [tasks, setTasks] = useState<KanbanTask[]>(INITIAL_KANBAN_TASKS);
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState<KanbanTask['priority']>('Medium');

  const columns: { key: KanbanTask['status']; label: string }[] = [
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'inprogress', label: 'In Progress' },
    { key: 'completed', label: 'Completed' },
  ];

  const handleMove = (taskId: string, target: KanbanTask['status']) => {
    setTasks((prev) => moveKanbanTask(prev, taskId, target));
    addToast('Task Moved', `Task ${taskId} moved to ${target}.`, 'info');
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newTask: KanbanTask = {
      id: `VL-${Math.floor(110 + Math.random() * 80)}`,
      title: title.trim(),
      description: desc.trim() || 'Newly created sprint task.',
      status: 'upcoming',
      priority,
      dueDate: '25 Oct, 2026',
      assignees: [userProfile.name],
      budget: 220,
      comments: 0,
    };
    setTasks((prev) => [newTask, ...prev]);
    setTitle('');
    setDesc('');
    setModalOpen(false);
    addToast('Task Created', `${newTask.title} added to Upcoming.`, 'success');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Kanban Board"
        breadcrumbItem="Kanban Board"
        parentTitle="Tasks"
        actions={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#556ee6] px-3.5 py-2 text-[12.5px] font-medium text-white hover:bg-[#485ec4]"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Task</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.key);
          return (
            <div key={col.key} className="skote-card flex flex-col p-4">
              <div className="mb-4 flex items-center justify-between border-b border-[#eff2f7] pb-3 dark:border-[#32394e]">
                <h3 className="text-[14px] font-semibold text-[#495057] dark:text-[#eff2f7]">{col.label}</h3>
                <span className="rounded bg-[#556ee6]/15 px-2 py-0.5 text-[11px] font-semibold text-[#556ee6] tabular-nums">
                  {colTasks.length}
                </span>
              </div>

              <div className="space-y-3">
                {colTasks.map((task) => (
                  <div
                    key={task.id}
                    className="rounded-md border border-[#eff2f7] bg-[#f8f8fb]/70 p-4 dark:border-[#32394e] dark:bg-[#222736]"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11.5px]">
                      <span className="font-mono font-semibold text-[#556ee6]">{task.id}</span>
                      <span
                        className={`rounded px-2 py-0.5 font-semibold ${
                          task.priority === 'High'
                            ? 'bg-[#f46a6a]/15 text-[#d94646] dark:text-[#f46a6a]'
                            : task.priority === 'Medium'
                              ? 'bg-[#f1b44c]/15 text-[#c88a1e] dark:text-[#f1b44c]'
                              : 'bg-[#34c38f]/15 text-[#229a6f] dark:text-[#34c38f]'
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>
                    <h4 className="mt-2 text-[14px] font-semibold text-[#495057] dark:text-[#eff2f7]">{task.title}</h4>
                    <p className="mt-1 text-[12.5px] text-[#74788d] dark:text-[#a6b0cf]">{task.description}</p>

                    <div className="mt-3 flex items-center justify-between border-t border-[#eff2f7] pt-3 text-[12px] dark:border-[#32394e]">
                      <span className="text-[#74788d] tabular-nums">Due {task.dueDate}</span>
                      <span className="font-semibold text-[#495057] tabular-nums dark:text-[#eff2f7]">${task.budget}</span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {columns
                        .filter((c) => c.key !== task.status)
                        .map((target) => (
                          <button
                            key={target.key}
                            type="button"
                            onClick={() => handleMove(task.id, target.key)}
                            className="inline-flex items-center gap-1 rounded border border-[#ced4da] bg-white px-2 py-1 text-[11px] font-medium text-[#495057] hover:border-[#556ee6] hover:text-[#556ee6] dark:border-[#32394e] dark:bg-[#2a3042] dark:text-[#eff2f7]"
                          >
                            <ArrowRight className="h-3 w-3" />
                            <span>{target.label}</span>
                          </button>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Kanban Task">
        <form onSubmit={handleAddTask} className="space-y-3.5 text-[13px]">
          <input
            type="text"
            required
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
          />
          <textarea
            rows={3}
            placeholder="Task description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as KanbanTask['priority'])}
            className="w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
          >
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-md border border-[#ced4da] px-4 py-2 dark:border-[#32394e]">
              Cancel
            </button>
            <button type="submit" className="rounded-md bg-[#556ee6] px-4 py-2 font-medium text-white">
              Add Task
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

/* 5. FILE MANAGER */
export const FileManagerPage: React.FC = () => {
  const { addToast } = useTheme();
  const [files, setFiles] = useState([
    { id: 'f1', name: 'Design-System-Specs.fig', size: '24.5 MB', modified: '12 Oct, 2026', folder: 'Design' },
    { id: 'f2', name: 'Q4-Financial-Audit.xlsx', size: '4.2 MB', modified: '10 Oct, 2026', folder: 'Finance' },
    { id: 'f3', name: 'Velora-API-Schema.json', size: '1.1 MB', modified: '08 Oct, 2026', folder: 'Engineering' },
    { id: 'f4', name: 'Brand-Assets-Pack.zip', size: '68.0 MB', modified: '04 Oct, 2026', folder: 'Marketing' },
  ]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFiles((prev) => [
      {
        id: `f-${Date.now()}`,
        name: file.name,
        size: `${Math.max(0.1, file.size / (1024 * 1024)).toFixed(1)} MB`,
        modified: 'Just now',
        folder: 'Uploads',
      },
      ...prev,
    ]);
    addToast('File Uploaded', `${file.name} added to File Manager.`, 'success');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="File Manager"
        breadcrumbItem="File Manager"
        parentTitle="Apps"
        actions={
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#556ee6] px-3.5 py-2 text-[12.5px] font-medium text-white hover:bg-[#485ec4]">
            <UploadCloud className="h-4 w-4" />
            <span>Upload File</span>
            <input type="file" onChange={handleUpload} className="sr-only" />
          </label>
        }
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { name: 'Design', count: '18 files · 1.2 GB' },
              { name: 'Finance', count: '24 files · 420 MB' },
              { name: 'Engineering', count: '46 files · 2.8 GB' },
            ].map((dir) => (
              <div key={dir.name} className="skote-card flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#f1b44c]/15 text-[#c88a1e] dark:text-[#f1b44c]">
                  <Folder className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-[#495057] dark:text-[#eff2f7]">{dir.name}</p>
                  <p className="text-[12px] text-[#74788d]">{dir.count}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="skote-card p-5">
            <h3 className="mb-4 text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Recent Files</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-start text-[13px]">
                <thead>
                  <tr className="border-b border-[#eff2f7] text-[#74788d] dark:border-[#32394e]">
                    <th className="pb-2.5 text-start font-medium">Name</th>
                    <th className="pb-2.5 text-start font-medium">Folder</th>
                    <th className="pb-2.5 text-start font-medium">Modified</th>
                    <th className="pb-2.5 text-end font-medium">Size</th>
                    <th className="pb-2.5 text-end font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
                  {files.map((f) => (
                    <tr key={f.id}>
                      <td className="py-3 font-medium text-[#495057] dark:text-[#eff2f7]">
                        <span className="inline-flex items-center gap-2">
                          <File className="h-4 w-4 text-[#556ee6]" />
                          {f.name}
                        </span>
                      </td>
                      <td className="py-3 text-[#74788d]">{f.folder}</td>
                      <td className="py-3 text-[#74788d] tabular-nums">{f.modified}</td>
                      <td className="py-3 text-end text-[#495057] tabular-nums dark:text-[#eff2f7]">{f.size}</td>
                      <td className="py-3 text-end">
                        <button
                          type="button"
                          onClick={() => setFiles((prev) => prev.filter((x) => x.id !== f.id))}
                          aria-label={`Delete ${f.name}`}
                          className="rounded p-1 text-[#f46a6a] hover:bg-[#f46a6a]/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4">
          <ChartCard
            title="Storage Capacity"
            subtitle="34.2 GB of 64 GB used"
            type="radialBar"
            height={280}
            series={[54]}
            options={{
              colors: ['#556ee6'],
              labels: ['Used Space'],
              plotOptions: {
                radialBar: {
                  hollow: { size: '64%' },
                  dataLabels: {
                    value: { fontSize: '20px', fontWeight: 700 },
                  },
                },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
};
