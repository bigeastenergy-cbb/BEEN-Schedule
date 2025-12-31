import React, { useState, useEffect } from 'react';

const CREW_MEMBERS = [
  { id: 'mark', name: 'Mark Zanetto', password: 'been2025', shows: ['beew', 'hoopscap'], role: 'admin' },
  { id: 'casey', name: 'Casey Matthews', password: 'been2025', shows: ['beew'], role: 'admin' },
  { id: 'kenny', name: 'Kenny Frease', password: 'rollblob', shows: ['rollblob'], role: 'host' },
  { id: 'coop', name: 'Coop Ledford', password: 'rollblob', shows: ['rollblob'], role: 'host' },
  { id: 'cap', name: 'Jason "Cap" Meyer', password: 'rollblob', shows: ['rollblob'], role: 'host' },
  { id: 'matt', name: 'Matt Janus', password: 'holynova', shows: ['holynova', 'bigeastbeat'], role: 'host' },
  { id: 'david', name: 'David White', password: 'holynova', shows: ['holynova'], role: 'host' },
  { id: 'bryan', name: 'Bryan Webster', password: 'pirates', shows: ['piratevibes', 'bigeastbeat'], role: 'host' },
  { id: 'roosevelt', name: 'Roosevelt Jones', password: 'dawghouse', shows: ['dawghouse'], role: 'host' },
  { id: 'rasheen', name: 'Rasheen Carbin', password: 'hoya', shows: ['bluegray'], role: 'host' },
  { id: 'owen', name: 'Owen Rosen', password: 'hoya', shows: ['bluegray'], role: 'host' },
  { id: 'andy', name: 'Andy Thompson', password: 'depaud', shows: ['depaud'], role: 'host' },
  { id: 'nick', name: 'Nick Palazzolo', password: 'depaud', shows: ['depaud'], role: 'host' },
  { id: 'john', name: 'John Maniatis', password: 'depaud', shows: ['depaud'], role: 'host' },
  { id: 'jay', name: 'Jay Holahan', password: 'johnnies', shows: ['johnnies'], role: 'host' },
  { id: 'tee', name: 'Tee Baker', password: 'built2ball', shows: ['builtttoball'], role: 'host' },
  { id: 'fredrick', name: 'Fredrick Cannon', password: 'business', shows: ['businessgame'], role: 'host' },
  { id: 'rolljays', name: 'Roll Jays Crew', password: 'rolljays', shows: ['rolljays'], role: 'host' },
];

const SHOWS = [
  { id: 'beew', name: 'Big East Energy Weekly', color: '#1e40af' },
  { id: 'hoopscap', name: 'The Hoops Cap Pod', color: '#002868' },
  { id: 'rolljays', name: 'Roll Jays Podcast', color: '#005CA9' },
  { id: 'holynova', name: 'Holy Nova', color: '#003366' },
  { id: 'piratevibes', name: 'Pirate Vibes', color: '#004488' },
  { id: 'dawghouse', name: 'The DawgHouse', color: '#13294B' },
  { id: 'rollblob', name: 'Roll Blob (LIVE)', color: '#0C2340' },
  { id: 'bluegray', name: 'Blue and Gray', color: '#041E42' },
  { id: 'depaud', name: 'The Depaud', color: '#005EB8' },
  { id: 'johnnies', name: 'The Johnnies Report', color: '#BA0C2F' },
  { id: 'builtttoball', name: 'Built to Ball', color: '#6B21A8' },
  { id: 'bigeastbeat', name: 'Big East Beat', color: '#0EA5E9' },
  { id: 'businessgame', name: 'The Business of the Game', color: '#059669' },
  { id: 'energyexchange', name: 'Energy Exchange', color: '#DC2626' },
  { id: 'livereaction', name: 'Live Reaction Show', color: '#F97316' },
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const TIME_SLOTS = [
  { id: '7am', label: '7:00 AM', description: 'Morning Show / Premiere' },
  { id: '1pm', label: '1:00 PM', description: 'Afternoon Feature' },
  { id: '7pm', label: '7:00 PM+', description: 'Live Reaction Shows' },
];

const DEFAULT_SCHEDULE = {
  '2025-01-06-Monday-7am': 'bigeastbeat',
  '2025-01-06-Monday-1pm': 'hoopscap',
  '2025-01-06-Monday-7pm': 'rollblob',
  '2025-01-06-Tuesday-7am': 'bluegray',
  '2025-01-06-Tuesday-1pm': 'holynova',
  '2025-01-06-Tuesday-7pm': 'livereaction',
  '2025-01-06-Wednesday-7am': 'dawghouse',
  '2025-01-06-Wednesday-1pm': 'rolljays',
  '2025-01-06-Wednesday-7pm': 'rollblob',
  '2025-01-06-Thursday-7am': 'depaud',
  '2025-01-06-Thursday-1pm': 'hoopscap',
  '2025-01-06-Thursday-7pm': 'livereaction',
  '2025-01-06-Friday-7am': 'piratevibes',
  '2025-01-06-Friday-1pm': 'beew',
  '2025-01-06-Friday-7pm': 'rollblob',
  '2025-01-06-Saturday-7am': 'johnnies',
  '2025-01-06-Saturday-1pm': 'builtttoball',
  '2025-01-06-Saturday-7pm': 'livereaction',
  '2025-01-06-Sunday-7am': 'businessgame',
  '2025-01-06-Sunday-1pm': 'holynova',
  '2025-01-06-Sunday-7pm': 'rollblob',
};

const STORAGE_KEYS = {
  schedule: 'been-schedule-v2',
  requests: 'been-requests',
  session: 'been-session',
};

const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      return null;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  },
  delete: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  }
};

export default function App() {
  const [user, setUser] = useState(null);
  const [schedule, setSchedule] = useState({});
  const [requests, setRequests] = useState([]);
  const [view, setView] = useState('schedule');
  const [weekOf, setWeekOf] = useState('2025-01-06');
  const [loading, setLoading] = useState(true);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [requestForm, setRequestForm] = useState({ type: 'live', day: 'Monday', note: '' });
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [saveStatus, setSaveStatus] = useState('');

  useEffect(() => {
    const savedSession = storage.get(STORAGE_KEYS.session);
    if (savedSession) {
      const savedUser = CREW_MEMBERS.find(c => c.id === savedSession);
      if (savedUser) setUser(savedUser);
    }
    const savedSchedule = storage.get(STORAGE_KEYS.schedule);
    setSchedule(savedSchedule || DEFAULT_SCHEDULE);
    const savedRequests = storage.get(STORAGE_KEYS.requests);
    setRequests(savedRequests || []);
    setLoading(false);
  }, []);

  const handleLogin = () => {
    const member = CREW_MEMBERS.find(
      c => c.id === loginForm.username.toLowerCase() || c.name.toLowerCase() === loginForm.username.toLowerCase()
    );
    if (member && member.password === loginForm.password) {
      setUser(member);
      setLoginError('');
      storage.set(STORAGE_KEYS.session, member.id);
    } else {
      setLoginError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setUser(null);
    storage.delete(STORAGE_KEYS.session);
  };

  const saveSchedule = (newSchedule) => {
    setSchedule(newSchedule);
    setSaveStatus('Saving...');
    storage.set(STORAGE_KEYS.schedule, newSchedule);
    setSaveStatus('Saved ✓');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  const saveRequests = (newRequests) => {
    setRequests(newRequests);
    storage.set(STORAGE_KEYS.requests, newRequests);
  };

  const submitRequest = () => {
    const newRequest = {
      id: Date.now(),
      userId: user.id,
      userName: user.name,
      showId: user.shows[0],
      type: requestForm.type,
      day: requestForm.day,
      note: requestForm.note,
      status: 'pending',
      createdAt: new Date().toISOString(),
      weekOf: weekOf,
    };
    const updated = [...requests, newRequest];
    saveRequests(updated);
    setRequestForm({ type: 'live', day: 'Monday', note: '' });
    setView('requests');
  };

  const handleRequestAction = (requestId, action) => {
    const updated = requests.map(r =>
      r.id === requestId ? { ...r, status: action, reviewedBy: user.name } : r
    );
    saveRequests(updated);
    if (action === 'approved') {
      const request = requests.find(r => r.id === requestId);
      if (request) {
        const slotTime = request.type === 'live' ? '7pm' : (request.type === 'weekend-am' ? '7am' : '1pm');
        const key = `${request.weekOf}-${request.day}-${slotTime}`;
        const newSchedule = { ...schedule, [key]: request.showId };
        saveSchedule(newSchedule);
      }
    }
  };

  const getSlotKey = (day, time) => `${weekOf}-${day}-${time}`;
  const getShowForSlot = (day, time) => {
    const key = getSlotKey(day, time);
    const showId = schedule[key];
    return SHOWS.find(s => s.id === showId);
  };
  const getShowById = (id) => SHOWS.find(s => s.id === id);

  const changeWeek = (delta) => {
    const current = new Date(weekOf);
    current.setDate(current.getDate() + (delta * 7));
    setWeekOf(current.toISOString().split('T')[0]);
  };

  const getWeekLabel = () => {
    const start = new Date(weekOf);
    const end = new Date(weekOf);
    end.setDate(end.getDate() + 6);
    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  const getMySchedule = () => {
    const mySlots = [];
    DAYS.forEach((day, dayIndex) => {
      TIME_SLOTS.forEach(time => {
        const showId = schedule[getSlotKey(day, time.id)];
        if (showId && user.shows.includes(showId)) {
          mySlots.push({ day, time: time.label, showId, dayIndex });
        }
      });
    });
    return mySlots.sort((a, b) => a.dayIndex - b.dayIndex);
  };

  const assignShow = (showId) => {
    if (!selectedSlot || user.role !== 'admin') return;
    const key = getSlotKey(selectedSlot.day, selectedSlot.time);
    const newSchedule = { ...schedule, [key]: showId };
    saveSchedule(newSchedule);
    setSelectedSlot(null);
  };

  const clearSlot = () => {
    if (!selectedSlot || user.role !== 'admin') return;
    const key = getSlotKey(selectedSlot.day, selectedSlot.time);
    const newSchedule = { ...schedule };
    delete newSchedule[key];
    saveSchedule(newSchedule);
    setSelectedSlot(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-800 rounded-2xl p-8 w-full max-w-md">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <span className="text-3xl font-black text-white">BE</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">BEEN Scheduler</h1>
              <p className="text-slate-400">Big East Energy Network</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Username</label>
              <input
                type="text"
                value={loginForm.username}
                onChange={e => setLoginForm({ ...loginForm, username: e.target.value })}
                className="w-full px-4 py-3 bg-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your name or ID"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Password</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-3 bg-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter password"
              />
            </div>
            {loginError && (
              <div className="text-red-400 text-sm bg-red-900/30 px-4 py-2 rounded-lg">{loginError}</div>
            )}
            <button
              onClick={handleLogin}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-white transition"
            >
              Sign In
            </button>
          </div>
          <p className="text-slate-500 text-sm text-center mt-6">Contact Mark or Casey if you need login help</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-20">
      <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 border-b border-blue-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="text-2xl font-black text-blue-900">BE</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">BEEN Scheduler</h1>
                <p className="text-blue-300 text-sm">Welcome, {user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {saveStatus && (
                <span className={`text-sm px-3 py-1 rounded ${saveStatus.includes('✓') ? 'bg-green-600' : 'bg-yellow-600'}`}>{saveStatus}</span>
              )}
              {user.role === 'admin' && (
                <span className="px-3 py-1 bg-amber-600 rounded-full text-xs font-semibold">ADMIN</span>
              )}
              <button onClick={handleLogout} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm transition">
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-slate-800 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setView('schedule')} className={`px-4 py-2 rounded-lg font-medium transition ${view === 'schedule' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
              📅 Full Schedule
            </button>
            <button onClick={() => setView('my-schedule')} className={`px-4 py-2 rounded-lg font-medium transition ${view === 'my-schedule' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
              🎙️ My Shows
            </button>
            <button onClick={() => setView('request')} className={`px-4 py-2 rounded-lg font-medium transition ${view === 'request' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
              ✋ Request Slot
            </button>
            <button onClick={() => setView('requests')} className={`px-4 py-2 rounded-lg font-medium transition relative ${view === 'requests' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
              📋 Requests
              {requests.filter(r => r.status === 'pending').length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
                  {requests.filter(r => r.status === 'pending').length}
                </span>
              )}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => changeWeek(-1)} className="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition">←</button>
            <span className="font-semibold text-sm md:text-base min-w-[180px] text-center">{getWeekLabel()}</span>
            <button onClick={() => changeWeek(1)} className="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition">→</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {view === 'schedule' && (
          <div className="overflow-x-auto">
            <div className="grid grid-cols-8 gap-2 min-w-[800px]">
              <div className="space-y-2">
                <div className="h-12"></div>
                {TIME_SLOTS.map(slot => (
                  <div key={slot.id} className="h-24 flex flex-col justify-center pr-2 text-right">
                    <div className="font-bold text-sm">{slot.label}</div>
                    <div className="text-xs text-slate-400">{slot.description}</div>
                  </div>
                ))}
              </div>
              {DAYS.map(day => (
                <div key={day} className="space-y-2">
                  <div className="h-12 bg-slate-800 rounded-lg flex items-center justify-center font-bold text-sm">{day.slice(0, 3)}</div>
                  {TIME_SLOTS.map(slot => {
                    const show = getShowForSlot(day, slot.id);
                    const isMyShow = show && user.shows.includes(show.id);
                    const isSelected = selectedSlot?.day === day && selectedSlot?.time === slot.id;
                    return (
                      <button
                        key={slot.id}
                        onClick={() => user.role === 'admin' && setSelectedSlot({ day, time: slot.id })}
                        className={`h-24 w-full rounded-lg border-2 transition-all p-2 ${isSelected ? 'border-yellow-400 ring-2 ring-yellow-400/50' : isMyShow ? 'border-green-400 border-2' : show ? 'border-transparent' : 'border-dashed border-slate-600'} ${user.role === 'admin' ? 'cursor-pointer hover:opacity-80' : ''}`}
                        style={show ? { backgroundColor: show.color } : { backgroundColor: 'rgb(30 41 59)' }}
                      >
                        {show ? (
                          <div className="h-full flex items-center justify-center">
                            <div className="font-bold text-xs text-center leading-tight">{show.name}</div>
                          </div>
                        ) : (
                          <div className="h-full flex items-center justify-center text-slate-500">
                            <span className="text-xl">+</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'my-schedule' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">My Shows This Week</h2>
            {getMySchedule().length === 0 ? (
              <div className="text-center py-12 bg-slate-800 rounded-xl">
                <p className="text-slate-400 text-lg">No shows scheduled for you this week</p>
                <button onClick={() => setView('request')} className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition">Request a Slot</button>
              </div>
            ) : (
              <div className="grid gap-4">
                {getMySchedule().map((slot, i) => {
                  const show = getShowById(slot.showId);
                  return (
                    <div key={i} className="rounded-xl p-5 flex items-center justify-between" style={{ backgroundColor: show?.color }}>
                      <div>
                        <div className="text-2xl font-bold">{show?.name}</div>
                        <div className="text-lg opacity-75 mt-1">{slot.day} @ {slot.time}</div>
                      </div>
                      <div className="text-5xl font-bold opacity-30">{slot.day.slice(0, 3)}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {view === 'request' && (
          <div className="max-w-xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Request a Time Slot</h2>
            <div className="bg-slate-800 rounded-xl p-6 space-y-6">
              <div>
                <label className="block text-sm text-slate-400 mb-2">Request Type</label>
                <select value={requestForm.type} onChange={e => setRequestForm({ ...requestForm, type: e.target.value })} className="w-full px-4 py-3 bg-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="live">🔴 7pm Live Reaction Show</option>
                  <option value="weekend-am">🌅 Weekend 7am (Evergreen Content)</option>
                  <option value="weekend-pm">☀️ Weekend 1pm (Evergreen Content)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Preferred Day</label>
                <select value={requestForm.day} onChange={e => setRequestForm({ ...requestForm, day: e.target.value })} className="w-full px-4 py-3 bg-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {requestForm.type === 'live' ? DAYS.map(day => <option key={day} value={day}>{day}</option>) : (
                    <>
                      <option value="Saturday">Saturday</option>
                      <option value="Sunday">Sunday</option>
                    </>
                  )}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Note (optional)</label>
                <textarea value={requestForm.note} onChange={e => setRequestForm({ ...requestForm, note: e.target.value })} className="w-full px-4 py-3 bg-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 h-24" placeholder="Any details about your content..." />
              </div>
              <div className="bg-slate-700/50 rounded-lg p-4">
                <p className="text-sm text-slate-300"><strong>Requesting for:</strong> {user.shows.map(s => getShowById(s)?.name).join(', ')}</p>
                <p className="text-sm text-slate-400 mt-1"><strong>Week of:</strong> {getWeekLabel()}</p>
              </div>
              <button onClick={submitRequest} className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition">Submit Request</button>
            </div>
          </div>
        )}

        {view === 'requests' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">{user.role === 'admin' ? 'All Requests' : 'My Requests'}</h2>
            {requests.length === 0 ? (
              <div className="text-center py-12 bg-slate-800 rounded-xl"><p className="text-slate-400">No requests yet</p></div>
            ) : (
              <div className="space-y-4">
                {requests.filter(r => user.role === 'admin' || r.userId === user.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map(request => {
                  const show = getShowById(request.showId);
                  return (
                    <div key={request.id} className="bg-slate-800 rounded-xl p-5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-3 h-12 rounded-full" style={{ backgroundColor: show?.color }} />
                          <div>
                            <div className="font-bold text-lg">{show?.name}</div>
                            <div className="text-slate-400">
                              {request.type === 'live' ? '🔴 Live @ 7pm' : request.type === 'weekend-am' ? '🌅 Weekend 7am' : '☀️ Weekend 1pm'}{' • '}{request.day}
                            </div>
                            <div className="text-sm text-slate-500 mt-1">Requested by {request.userName} • Week of {request.weekOf}</div>
                            {request.note && <div className="text-sm text-slate-400 mt-2 italic">"{request.note}"</div>}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {request.status === 'pending' ? (
                            user.role === 'admin' ? (
                              <>
                                <button onClick={() => handleRequestAction(request.id, 'approved')} className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition">✓ Approve</button>
                                <button onClick={() => handleRequestAction(request.id, 'denied')} className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition">✗ Deny</button>
                              </>
                            ) : (
                              <span className="px-4 py-2 bg-yellow-600 rounded-lg">⏳ Pending</span>
                            )
                          ) : request.status === 'approved' ? (
                            <span className="px-4 py-2 bg-green-600 rounded-lg">✓ Approved</span>
                          ) : (
                            <span className="px-4 py-2 bg-red-600 rounded-lg">✗ Denied</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {selectedSlot && user.role === 'admin' && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-4 bg-slate-700 border-b border-slate-600 flex items-center justify-between">
              <h3 className="font-bold text-lg">{selectedSlot.day} @ {TIME_SLOTS.find(t => t.id === selectedSlot.time)?.label}</h3>
              <button onClick={() => setSelectedSlot(null)} className="text-2xl hover:text-red-400">✕</button>
            </div>
            <div className="p-4 max-h-[60vh] overflow-y-auto grid grid-cols-2 gap-3">
              {SHOWS.map(show => (
                <button key={show.id} onClick={() => assignShow(show.id)} className="p-3 rounded-lg text-left hover:opacity-80 transition" style={{ backgroundColor: show.color }}>
                  <div className="font-bold text-sm">{show.name}</div>
                </button>
              ))}
            </div>
            <div className="p-4 bg-slate-700 border-t border-slate-600 flex gap-3">
              <button onClick={clearSlot} className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition">Clear Slot</button>
              <button onClick={() => setSelectedSlot(null)} className="px-4 py-2 bg-slate-600 hover:bg-slate-500 rounded-lg transition ml-auto">Cancel</button>
            </div>
          </div>
        </div>
      )}

      <footer className="fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-slate-400">
          <span>BEEN Internal Scheduler</span>
          <span>7am • 1pm • 7pm+ Live</span>
        </div>
      </footer>
    </div>
  );
}
