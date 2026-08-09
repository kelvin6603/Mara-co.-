import React, { useState, useEffect } from 'react';
import { getAccessToken, googleSignIn, initAuth, logout } from '../lib/firebase';
import { User } from 'firebase/auth';
import { Mail, CheckSquare, LogOut, CheckCircle, Clock } from 'lucide-react';

export function AdminDashboard() {
  const [needsAuth, setNeedsAuth] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'gmail' | 'tasks'>('gmail');
  
  const [emails, setEmails] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [taskLists, setTaskLists] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setUser(user);
        setNeedsAuth(false);
        fetchData(token, activeTab);
      },
      () => setNeedsAuth(true)
    );
    return () => unsubscribe();
  }, [activeTab]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setNeedsAuth(false);
        fetchData(result.accessToken, activeTab);
      }
    } catch (err) {
      console.error('Login failed:', err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setNeedsAuth(true);
    setEmails([]);
    setTasks([]);
  };

  const fetchData = async (token: string, tab: 'gmail' | 'tasks') => {
    setLoading(true);
    try {
      if (tab === 'gmail') {
        const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=10&q=is:unread', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.messages) {
          const emailDetails = await Promise.all(
            data.messages.map(async (msg: any) => {
              const msgRes = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}?format=metadata&metadataHeaders=Subject&metadataHeaders=From`, {
                headers: { Authorization: `Bearer ${token}` }
              });
              return msgRes.json();
            })
          );
          setEmails(emailDetails);
        } else {
          setEmails([]);
        }
      } else if (tab === 'tasks') {
        const res = await fetch('https://tasks.googleapis.com/tasks/v1/users/@me/lists', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.items && data.items.length > 0) {
          setTaskLists(data.items);
          const defaultList = data.items[0];
          const tasksRes = await fetch(`https://tasks.googleapis.com/tasks/v1/lists/${defaultList.id}/tasks`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          const tasksData = await tasksRes.json();
          setTasks(tasksData.items || []);
        } else {
          setTaskLists([]);
          setTasks([]);
        }
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (needsAuth) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center pt-24">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-stone-900 mb-6">Admin Access Required</h2>
          <p className="text-stone-600 mb-8">Please sign in with your Google Workspace account to access the dashboard.</p>
          <button 
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="w-full bg-stone-900 hover:bg-stone-800 text-white py-4 rounded-xl font-medium transition-colors flex items-center justify-center"
          >
            {isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 space-y-2">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200 mb-4 flex justify-between items-center">
              <div className="overflow-hidden">
                <p className="text-sm text-stone-500 font-medium">Logged in as</p>
                <p className="font-semibold text-stone-900 truncate">{user?.email}</p>
              </div>
              <button onClick={handleLogout} className="text-stone-400 hover:text-stone-600 ml-2 flex-shrink-0" title="Sign out">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
            
            <button
              onClick={() => setActiveTab('gmail')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'gmail' ? 'bg-amber-100 text-amber-900 font-medium' : 'hover:bg-stone-100 text-stone-600'}`}
            >
              <Mail className="w-5 h-5" />
              <span>Unread Emails</span>
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'tasks' ? 'bg-amber-100 text-amber-900 font-medium' : 'hover:bg-stone-100 text-stone-600'}`}
            >
              <CheckSquare className="w-5 h-5" />
              <span>Google Tasks</span>
            </button>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 min-h-[600px]">
              <h2 className="text-2xl font-bold text-stone-900 mb-6 flex items-center">
                {activeTab === 'gmail' ? (
                  <><Mail className="w-6 h-6 mr-3 text-amber-600" /> Recent Unread Inquiries</>
                ) : (
                  <><CheckSquare className="w-6 h-6 mr-3 text-amber-600" /> Administrative Tasks</>
                )}
              </h2>

              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
                </div>
              ) : activeTab === 'gmail' ? (
                <div className="space-y-4">
                  {emails.length === 0 ? (
                    <div className="text-center py-12 text-stone-500">
                      <CheckCircle className="w-12 h-12 mx-auto text-green-500 mb-4" />
                      <p className="text-lg">Inbox zero! No unread emails found.</p>
                    </div>
                  ) : (
                    emails.map((email: any) => {
                      const subject = email.payload.headers.find((h: any) => h.name === 'Subject')?.value || 'No Subject';
                      const from = email.payload.headers.find((h: any) => h.name === 'From')?.value || 'Unknown Sender';
                      return (
                        <div key={email.id} className="p-4 border border-stone-100 rounded-xl hover:shadow-md transition-shadow bg-stone-50/50">
                          <p className="font-semibold text-stone-900 truncate">{subject}</p>
                          <p className="text-sm text-stone-600 mt-1 truncate">From: {from}</p>
                          <p className="text-xs text-stone-400 mt-2">{email.snippet}</p>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {tasks.length === 0 ? (
                    <div className="text-center py-12 text-stone-500">
                      <CheckCircle className="w-12 h-12 mx-auto text-green-500 mb-4" />
                      <p className="text-lg">All caught up! No tasks found in your default list.</p>
                    </div>
                  ) : (
                    tasks.map((task: any) => (
                      <div key={task.id} className="flex items-start space-x-3 p-4 border border-stone-100 rounded-xl hover:shadow-md transition-shadow bg-stone-50/50">
                        <div className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center ${task.status === 'completed' ? 'bg-green-500 border-green-500 text-white' : 'border-stone-300'}`}>
                          {task.status === 'completed' && <CheckCircle className="w-3 h-3" />}
                        </div>
                        <div className="flex-1">
                          <p className={`font-medium ${task.status === 'completed' ? 'text-stone-400 line-through' : 'text-stone-900'}`}>{task.title}</p>
                          {task.notes && <p className="text-sm text-stone-500 mt-1">{task.notes}</p>}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
