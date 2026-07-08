import React, { useState } from 'react';

const NexaSoftDashboard = () => {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  // Users with permissions
  const users = {
    'admin@nexasoft.com': { 
      password: 'admin123', 
      role: 'admin', 
      name: 'مدير النظام', 
      permissions: ['view', 'edit', 'delete', 'manage_users', 'manage_clients'] 
    },
    'manager@nexasoft.com': { 
      password: 'manager123', 
      role: 'manager', 
      name: 'مدير المشاريع', 
      permissions: ['view', 'edit', 'manage_clients'] 
    },
    'client@example.com': { 
      password: 'client123', 
      role: 'client', 
      name: 'حساب العميل', 
      permissions: ['view'] 
    }
  };

  // Software Projects Data
  const projects = [
    { 
      id: 1, 
      name: 'تطبيق المتجر الإلكتروني', 
      platform: 'github', 
      budget: 250000, 
      spent: 185000, 
      tasks: 125, 
      completed: 98, 
      bugs: 8, 
      developers: 5, 
      status: 'active', 
      progress: 78 
    },
    { 
      id: 2, 
      name: 'نظام إدارة العملاء CRM', 
      platform: 'azure', 
      budget: 320000, 
      spent: 245000, 
      tasks: 156, 
      completed: 142, 
      bugs: 5, 
      developers: 6, 
      status: 'active', 
      progress: 91 
    },
    { 
      id: 3, 
      name: 'تطبيق الجوال للخدمات', 
      platform: 'gitlab', 
      budget: 180000, 
      spent: 95000, 
      tasks: 87, 
      completed: 62, 
      bugs: 12, 
      developers: 4, 
      status: 'active', 
      progress: 71 
    },
    { 
      id: 4, 
      name: 'واجهة API الرئيسية', 
      platform: 'bitbucket', 
      budget: 150000, 
      spent: 45000, 
      tasks: 98, 
      completed: 35, 
      bugs: 3, 
      developers: 3, 
      status: 'planning', 
      progress: 36 
    },
    { 
      id: 5, 
      name: 'لوحة التحكم الإدارية', 
      platform: 'jira', 
      budget: 200000, 
      spent: 168000, 
      tasks: 110, 
      completed: 102, 
      bugs: 4, 
      developers: 4, 
      status: 'active', 
      progress: 93 
    }
  ];

  // Team Members
  const teamMembers = [
    { 
      id: 1, 
      name: 'أحمد الدوسري', 
      role: 'مهندس برمجيات', 
      skills: 'React, Node.js, MongoDB', 
      projects: 3, 
      tasks: 28 
    },
    { 
      id: 2, 
      name: 'فاطمة السالم', 
      role: 'مهندسة الواجهات', 
      skills: 'Vue, CSS, UX/UI', 
      projects: 2, 
      tasks: 22 
    },
    { 
      id: 3, 
      name: 'محمد القحطاني', 
      role: 'مهندس القواعد', 
      skills: 'SQL, PostgreSQL, Optimization', 
      projects: 2, 
      tasks: 18 
    },
    { 
      id: 4, 
      name: 'ليلى الحربي', 
      role: 'مهندسة DevOps', 
      skills: 'Docker, Kubernetes, AWS', 
      projects: 2, 
      tasks: 16 
    },
    { 
      id: 5, 
      name: 'سارة المطيري', 
      role: 'مضمونة الجودة', 
      skills: 'Testing, Automation, QA', 
      projects: 3, 
      tasks: 24 
    }
  ];

  // Clients
  const clients = [
    { 
      id: 1, 
      name: 'شركة التكنولوجيا العربية', 
      email: 'tech@arabic-tech.sa', 
      projects: 2, 
      budget: 570000, 
      status: 'active' 
    },
    { 
      id: 2, 
      name: 'متجر الإلكترونيات', 
      email: 'store@electronics.sa', 
      projects: 1, 
      budget: 250000, 
      status: 'active' 
    },
    { 
      id: 3, 
      name: 'شركة الاستشارات المالية', 
      email: 'consulting@finance.sa', 
      projects: 2, 
      budget: 350000, 
      status: 'inactive' 
    }
  ];

  // Handlers
  const handleLogin = () => {
    const userData = users[email];
    if (userData && userData.password === password) {
      setUser({ email, ...userData });
      setCurrentPage('dashboard');
    } else {
      alert('بيانات الدخول غير صحيحة');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
    setSelectedProject(null);
  };

  const hasPermission = (permission) => {
    return user && user.permissions.includes(permission);
  };

  // LOGIN PAGE
  if (!user) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ 
          background: 'white', 
          padding: '40px', 
          borderRadius: '12px', 
          width: '100%', 
          maxWidth: '400px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
        }}>
          <h1 style={{ textAlign: 'center', marginBottom: '10px', fontSize: '32px', fontWeight: '700' }}>
            💻 NexaSoft
          </h1>
          <p style={{ textAlign: 'center', marginBottom: '30px', color: '#6b7280' }}>
            وكالة البرمجيات
          </p>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
              البريد الإلكتروني
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
              كلمة المرور
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <button
            onClick={handleLogin}
            style={{
              width: '100%',
              padding: '12px',
              background: '#0ea5e9',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            دخول
          </button>

          <div style={{
            marginTop: '30px',
            padding: '20px',
            background: '#f3f4f6',
            borderRadius: '8px',
            fontSize: '13px'
          }}>
            <p style={{ margin: '0 0 8px', fontWeight: '600' }}>حسابات تجريبية:</p>
            <p style={{ margin: '4px 0' }}>👑 admin@nexasoft.com / admin123</p>
            <p style={{ margin: '4px 0' }}>👔 manager@nexasoft.com / manager123</p>
            <p style={{ margin: '4px 0' }}>🔹 client@example.com / client123</p>
          </div>
        </div>
      </div>
    );
  }

  // MAIN DASHBOARD
  return (
    <div style={{ background: '#f9fafb', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      {/* HEADER */}
      <header style={{
        background: 'white',
        borderBottom: '1px solid #e5e7eb',
        padding: '20px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>💻 NexaSoft Dashboard</h1>
          <p style={{ margin: '4px 0 0', color: '#6b7280', fontSize: '14px' }}>مرحباً {user.name}</p>
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: '10px 20px',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          خروج
        </button>
      </header>

      {/* NAVIGATION */}
      <div style={{
        background: 'white',
        borderBottom: '1px solid #e5e7eb',
        padding: '0 30px',
        display: 'flex',
        gap: '30px'
      }}>
        <button
          onClick={() => { setCurrentPage('dashboard'); setSelectedProject(null); }}
          style={{
            padding: '16px 0',
            borderBottom: currentPage === 'dashboard' ? '3px solid #0ea5e9' : 'none',
            background: 'transparent',
            cursor: 'pointer',
            fontWeight: currentPage === 'dashboard' ? '600' : '500',
            color: currentPage === 'dashboard' ? '#0ea5e9' : '#6b7280',
            border: 'none'
          }}
        >
          📊 لوحة التحكم
        </button>
        <button
          onClick={() => setCurrentPage('projects')}
          style={{
            padding: '16px 0',
            borderBottom: currentPage === 'projects' ? '3px solid #0ea5e9' : 'none',
            background: 'transparent',
            cursor: 'pointer',
            fontWeight: currentPage === 'projects' ? '600' : '500',
            color: currentPage === 'projects' ? '#0ea5e9' : '#6b7280',
            border: 'none'
          }}
        >
          🚀 المشاريع
        </button>
        <button
          onClick={() => setCurrentPage('team')}
          style={{
            padding: '16px 0',
            borderBottom: currentPage === 'team' ? '3px solid #0ea5e9' : 'none',
            background: 'transparent',
            cursor: 'pointer',
            fontWeight: currentPage === 'team' ? '600' : '500',
            color: currentPage === 'team' ? '#0ea5e9' : '#6b7280',
            border: 'none'
          }}
        >
          👨‍💻 الفريق
        </button>
        {hasPermission('manage_clients') && (
          <button
            onClick={() => setCurrentPage('clients')}
            style={{
              padding: '16px 0',
              borderBottom: currentPage === 'clients' ? '3px solid #0ea5e9' : 'none',
              background: 'transparent',
              cursor: 'pointer',
              fontWeight: currentPage === 'clients' ? '600' : '500',
              color: currentPage === 'clients' ? '#0ea5e9' : '#6b7280',
              border: 'none'
            }}
          >
            🏢 العملاء
          </button>
        )}
        {user.role === 'admin' && (
          <button
            onClick={() => setCurrentPage('settings')}
            style={{
              padding: '16px 0',
              borderBottom: currentPage === 'settings' ? '3px solid #0ea5e9' : 'none',
              background: 'transparent',
              cursor: 'pointer',
              fontWeight: currentPage === 'settings' ? '600' : '500',
              color: currentPage === 'settings' ? '#0ea5e9' : '#6b7280',
              border: 'none'
            }}
          >
            ⚙️ الإعدادات
          </button>
        )}
      </div>

      {/* CONTENT */}
      <div style={{ padding: '30px' }}>
        {/* Dashboard Page */}
        {currentPage === 'dashboard' && !selectedProject && (
          <div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
              marginBottom: '30px'
            }}>
              <div style={{
                background: 'white',
                padding: '20px',
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}>
                <p style={{ margin: '0 0 10px', color: '#6b7280', fontSize: '14px' }}>
                  💰 إجمالي الميزانية
                </p>
                <h3 style={{ margin: '0', fontSize: '28px', fontWeight: '700' }}>1.1M ر.س</h3>
                <p style={{ margin: '8px 0 0', color: '#ef4444', fontSize: '13px' }}>738K مستخدم</p>
              </div>
              <div style={{
                background: 'white',
                padding: '20px',
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}>
                <p style={{ margin: '0 0 10px', color: '#6b7280', fontSize: '14px' }}>
                  ✅ المهام المكتملة
                </p>
                <h3 style={{ margin: '0', fontSize: '28px', fontWeight: '700' }}>439</h3>
                <p style={{ margin: '8px 0 0', color: '#10b981', fontSize: '13px' }}>من 576</p>
              </div>
              <div style={{
                background: 'white',
                padding: '20px',
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}>
                <p style={{ margin: '0 0 10px', color: '#6b7280', fontSize: '14px' }}>
                  🐛 الأخطاء المصححة
                </p>
                <h3 style={{ margin: '0', fontSize: '28px', fontWeight: '700' }}>32</h3>
                <p style={{ margin: '8px 0 0', color: '#10b981', fontSize: '13px' }}>4.6 يومياً</p>
              </div>
              <div style={{
                background: 'white',
                padding: '20px',
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}>
                <p style={{ margin: '0 0 10px', color: '#6b7280', fontSize: '14px' }}>
                  👨‍💻 الفريق النشط
                </p>
                <h3 style={{ margin: '0', fontSize: '28px', fontWeight: '700' }}>5</h3>
                <p style={{ margin: '8px 0 0', color: '#0ea5e9', fontSize: '13px' }}>مهندسين</p>
              </div>
            </div>

            <div style={{
              background: 'white',
              padding: '20px',
              borderRadius: '8px',
              border: '1px solid #e5e7eb'
            }}>
              <h3 style={{ margin: '0 0 20px', fontSize: '16px', fontWeight: '600' }}>المشاريع النشطة</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                    <th style={{
                      textAlign: 'right',
                      padding: '12px',
                      color: '#6b7280',
                      fontWeight: '600'
                    }}>المشروع</th>
                    <th style={{
                      textAlign: 'center',
                      padding: '12px',
                      color: '#6b7280',
                      fontWeight: '600'
                    }}>التقدم</th>
                    <th style={{
                      textAlign: 'center',
                      padding: '12px',
                      color: '#6b7280',
                      fontWeight: '600'
                    }}>المهام</th>
                    <th style={{
                      textAlign: 'center',
                      padding: '12px',
                      color: '#6b7280',
                      fontWeight: '600'
                    }}>الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                      <td style={{
                        padding: '12px',
                        color: '#1f2937',
                        fontWeight: '500'
                      }}>{project.name}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{project.progress}%</td>
                      <td style={{
                        padding: '12px',
                        textAlign: 'center',
                        color: '#0ea5e9',
                        fontWeight: '600'
                      }}>{project.completed}/{project.tasks}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <span style={{
                          padding: '4px 12px',
                          background: project.status === 'active' ? '#dcfce7' : '#fef3c7',
                          color: project.status === 'active' ? '#166534' : '#92400e',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: '600'
                        }}>
                          {project.status === 'active' ? '✓ نشط' : '⊙ قيد'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Projects Page */}
        {currentPage === 'projects' && !selectedProject && (
          <div>
            <h2 style={{ margin: '0 0 20px', fontSize: '22px', fontWeight: '700' }}>المشاريع البرمجية</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '20px'
            }}>
              {projects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  style={{
                    background: 'white',
                    padding: '20px',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    cursor: 'pointer'
                  }}
                >
                  <h3 style={{ margin: '0 0 12px', fontSize: '16px', fontWeight: '600' }}>
                    {project.name}
                  </h3>
                  <p style={{ margin: '4px 0', color: '#6b7280', fontSize: '13px' }}>
                    الميزانية: {(project.budget / 1000).toFixed(0)}K ر.س
                  </p>
                  <p style={{ margin: '4px 0', color: '#6b7280', fontSize: '13px' }}>
                    الفريق: {project.developers} مهندسين
                  </p>
                  <div style={{ marginTop: '12px' }}>
                    <p style={{ margin: '0 0 4px', color: '#6b7280', fontSize: '12px' }}>
                      التقدم: {project.progress}%
                    </p>
                    <div style={{
                      background: '#f3f4f6',
                      borderRadius: '4px',
                      height: '8px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        background: '#0ea5e9',
                        height: '100%',
                        width: `${project.progress}%`
                      }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Team Page */}
        {currentPage === 'team' && (
          <div>
            <h2 style={{ margin: '0 0 20px', fontSize: '22px', fontWeight: '700' }}>فريق التطوير</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px'
            }}>
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  style={{
                    background: 'white',
                    padding: '20px',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: '#0ea5e9',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '600'
                    }}>
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <h3 style={{ margin: '0', fontSize: '14px', fontWeight: '600' }}>
                        {member.name}
                      </h3>
                      <p style={{ margin: '2px 0 0', color: '#6b7280', fontSize: '12px' }}>
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <p style={{ margin: '8px 0', color: '#6b7280', fontSize: '12px' }}>
                    المهارات: {member.skills}
                  </p>
                  <div style={{ background: '#f9fafb', padding: '12px', borderRadius: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>المشاريع</span>
                      <span style={{ fontWeight: '600' }}>{member.projects}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>المهام</span>
                      <span style={{ fontWeight: '600', color: '#0ea5e9' }}>{member.tasks}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Clients Page */}
        {currentPage === 'clients' && (
          <div>
            <h2 style={{ margin: '0 0 20px', fontSize: '22px', fontWeight: '700' }}>العملاء</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px'
            }}>
              {clients.map((client) => (
                <div
                  key={client.id}
                  style={{
                    background: 'white',
                    padding: '20px',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}
                >
                  <h3 style={{ margin: '0 0 8px', fontSize: '16px', fontWeight: '600' }}>
                    {client.name}
                  </h3>
                  <p style={{ margin: '4px 0', color: '#6b7280', fontSize: '13px' }}>
                    📧 {client.email}
                  </p>
                  <div style={{ background: '#f9fafb', padding: '12px', borderRadius: '6px', marginTop: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>المشاريع</span>
                      <span style={{ fontWeight: '600' }}>{client.projects}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>الميزانية</span>
                      <span style={{ fontWeight: '600', color: '#0ea5e9' }}>
                        {(client.budget / 1000).toFixed(0)}K
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings Page */}
        {currentPage === 'settings' && (
          <div>
            <h2 style={{ margin: '0 0 20px', fontSize: '22px', fontWeight: '700' }}>الإعدادات</h2>
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '8px',
              border: '1px solid #e5e7eb',
              maxWidth: '600px'
            }}>
              <h3 style={{ margin: '0 0 20px', fontSize: '16px', fontWeight: '600' }}>👥 المستخدمون</h3>
              {Object.entries(users).map(([email, userData]) => (
                <div
                  key={email}
                  style={{
                    padding: '12px',
                    background: '#f9fafb',
                    borderRadius: '6px',
                    marginBottom: '10px',
                    display: 'flex',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <p style={{ margin: '0', fontWeight: '600', fontSize: '14px' }}>{userData.name}</p>
                    <p style={{ margin: '2px 0 0', color: '#6b7280', fontSize: '12px' }}>{email}</p>
                  </div>
                  <span style={{
                    padding: '4px 10px',
                    background: userData.role === 'admin' ? '#fed7aa' : '#bfdbfe',
                    color: userData.role === 'admin' ? '#92400e' : '#1e40af',
                    borderRadius: '16px',
                    fontSize: '11px',
                    fontWeight: '600'
                  }}>
                    {userData.role === 'admin' ? '👑' : userData.role === 'manager' ? '👔' : '🔹'} {userData.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Project Details */}
        {selectedProject && (
          <div>
            <button
              onClick={() => setSelectedProject(null)}
              style={{
                marginBottom: '20px',
                padding: '8px 16px',
                background: '#e5e7eb',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              ← العودة
            </button>
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '8px',
              border: '1px solid #e5e7eb'
            }}>
              <h2 style={{ margin: '0 0 20px', fontSize: '24px', fontWeight: '700' }}>
                {selectedProject.name}
              </h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '20px'
              }}>
                <div>
                  <p style={{ margin: '0 0 8px', color: '#6b7280', fontSize: '13px' }}>الميزانية</p>
                  <h3 style={{ margin: '0', fontSize: '20px', fontWeight: '700' }}>
                    {(selectedProject.budget / 1000).toFixed(0)}K
                  </h3>
                </div>
                <div>
                  <p style={{ margin: '0 0 8px', color: '#6b7280', fontSize: '13px' }}>المستخدم</p>
                  <h3 style={{ margin: '0', fontSize: '20px', fontWeight: '700', color: '#ef4444' }}>
                    {(selectedProject.spent / 1000).toFixed(0)}K
                  </h3>
                </div>
                <div>
                  <p style={{ margin: '0 0 8px', color: '#6b7280', fontSize: '13px' }}>التقدم</p>
                  <h3 style={{ margin: '0', fontSize: '20px', fontWeight: '700', color: '#10b981' }}>
                    {selectedProject.progress}%
                  </h3>
                </div>
                <div>
                  <p style={{ margin: '0 0 8px', color: '#6b7280', fontSize: '13px' }}>المهام</p>
                  <h3 style={{ margin: '0', fontSize: '20px', fontWeight: '700', color: '#0ea5e9' }}>
                    {selectedProject.completed}/{selectedProject.tasks}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NexaSoftDashboard;
