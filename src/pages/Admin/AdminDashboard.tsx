import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminLogin } from './AdminLogin';
import { ManageProducts } from './ManageProducts';
import { ManageQuotes } from './ManageQuotes';
import { SystemSettings } from './SystemSettings';
import { mockDb } from '../../db/mockDb';
import { Line, Doughnut } from 'react-chartjs-2';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, 
  PointElement, LineElement, Title, Tooltip, 
  Legend, ArcElement, BarElement 
} from 'chart.js';
import { 
  LayoutDashboard, ShoppingBag, FileText, 
  Settings, LogOut, Bell, Activity, Layers 
} from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend);

export const AdminDashboard: React.FC = () => {
  const { isAdmin, logoutAdmin, notifications, markNotificationRead } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'quotes' | 'settings'>('overview');
  
  // Local Stats
  const [statCounts, setStatCounts] = useState({
    products: 0,
    enquiries: 0,
    enquirySum: 0,
    unreadAlerts: 0
  });

  const [recentEnquiries, setRecentEnquiries] = useState<any[]>([]);

  useEffect(() => {
    if (isAdmin) {
      refreshData();
    }
  }, [isAdmin, activeTab, notifications]);

  const refreshData = () => {
    const prods = mockDb.getProducts();
    const enqs = mockDb.getEnquiries();
    const unread = notifications.filter(n => !n.read).length;

    const totalEnqVal = enqs.reduce((sum, e) => {
      const eVal = e.items.reduce((acc, item) => acc + (item.qty * item.price), 0);
      return sum + eVal;
    }, 0);

    setStatCounts({
      products: prods.length,
      enquiries: enqs.length,
      enquirySum: totalEnqVal,
      unreadAlerts: unread
    });

    setRecentEnquiries(enqs.slice(0, 5));
  };

  if (!isAdmin) {
    return <AdminLogin />;
  }

  // Sidebar Links
  const sidebarLinks = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={16} /> },
    { id: 'products', label: 'Products', icon: <ShoppingBag size={16} /> },
    { id: 'quotes', label: 'Enquiries & RFQs', icon: <FileText size={16} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
  ] as const;

  // Chart 1: Sourcing Volume Trend (line chart)
  const lineChartData = {
    labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    datasets: [
      {
        label: 'Sourcing Valuation (₹)',
        data: [250000, 390000, 540000, 480000, 680000, statCounts.enquirySum + 150000],
        borderColor: '#FF6A00',
        backgroundColor: 'rgba(255, 106, 0, 0.1)',
        tension: 0.4,
        fill: true,
      }
    ]
  };

  // Chart 2: Sourcing Categories
  const doughnutData = {
    labels: ['Kitchen Products', 'Electronics', 'Storage', 'Daily Utility', 'Home Essentials'],
    datasets: [
      {
        data: [35, 20, 15, 18, 12],
        backgroundColor: [
          '#FF6A00',
          '#0F172A',
          '#16C784',
          '#94A3B8',
          '#E2E8F0'
        ],
        borderWidth: 0,
      }
    ]
  };

  return (
    <div className="pt-20 min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row text-left">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-100 flex flex-col justify-between py-8 px-5 shrink-0 shadow-[2px_0_10px_rgba(0,0,0,0.01)]">
        <div>
          <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block px-3 mb-6">
            Admin console
          </span>

          <nav className="flex flex-col gap-1.5">
            {sidebarLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`w-full flex items-center gap-3 py-3 px-4 rounded-xl text-xs font-bold transition-all ${
                  activeTab === link.id
                    ? 'bg-primary text-white shadow-premium'
                    : 'text-gray-500 hover:bg-secondary'
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Exit */}
        <button
          onClick={logoutAdmin}
          className="w-full flex items-center gap-3 py-3 px-4 rounded-xl text-xs font-bold text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors mt-8"
        >
          <LogOut size={16} />
          <span>Exit Portal</span>
        </button>
      </aside>

      {/* MAIN WORKSPACE */}
      <main className="flex-grow p-6 md:p-10 max-w-7xl">
        
        {/* OVERVIEW PANEL */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-8 animate-in fade-in duration-300">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-gray-200 pb-5">
              <div>
                <h3 className="text-2xl font-extrabold text-primary tracking-tight">Enterprise Performance Summary</h3>
                <p className="text-xs text-gray-500 mt-1 font-semibold">Live portal diagnostics showing sourcing enquiries, catalog records, and traffic metrics.</p>
              </div>

              <div className="relative">
                <div className="bg-white border border-gray-200 shadow-sm p-2 rounded-xl flex items-center gap-2">
                  <Bell size={16} className={statCounts.unreadAlerts > 0 ? 'text-accent animate-swing' : 'text-gray-400'} />
                  <span className="text-xs font-bold text-gray-600">{statCounts.unreadAlerts} Alerts Pending</span>
                </div>
              </div>
            </div>

            {/* Quick stats grids */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-premium flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                  <ShoppingBag size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase leading-none block mb-1">Catalogued Products</span>
                  <span className="text-lg font-extrabold text-primary">{statCounts.products} SKUs</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-premium flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-success/10 text-success flex items-center justify-center">
                  <FileText size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase leading-none block mb-1">Bulk Enquiries</span>
                  <span className="text-lg font-extrabold text-primary">{statCounts.enquiries} Orders</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-premium flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Activity size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase leading-none block mb-1">Sourcing Valuation</span>
                  <span className="text-lg font-extrabold text-primary font-mono">₹{statCounts.enquirySum.toLocaleString()}</span>
                </div>
              </div>

            </div>

            {/* Graphs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              <div className="lg:col-span-8 bg-white border border-gray-100 p-6 rounded-3xl shadow-premium h-[320px]">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-400 mb-4">Sourcing Enquiries Volume (6 Months)</h4>
                <div className="h-[230px] flex items-center justify-center">
                  <Line 
                    data={lineChartData} 
                    options={{ 
                      responsive: true, 
                      maintainAspectRatio: false,
                      plugins: { legend: { display: false } },
                      scales: { y: { ticks: { font: { size: 10 } } }, x: { ticks: { font: { size: 10 } } } }
                    }} 
                  />
                </div>
              </div>

              <div className="lg:col-span-4 bg-white border border-gray-100 p-6 rounded-3xl shadow-premium h-[320px]">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-400 mb-4">Sourcing Categories share</h4>
                <div className="h-[200px] flex items-center justify-center">
                  <Doughnut 
                    data={doughnutData} 
                    options={{ 
                      responsive: true, 
                      maintainAspectRatio: false,
                      plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 9 } } } }
                    }} 
                  />
                </div>
              </div>

            </div>

            {/* Alarm logs & Recent enquiries list */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              <div className="lg:col-span-5 bg-white border border-gray-100 p-6 rounded-3xl shadow-premium flex flex-col justify-between max-h-[300px]">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-400 mb-3.5">Logistics Alert Center</h4>
                <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-3">
                  {notifications.slice(0, 10).map((n) => (
                    <div 
                      key={n.id} 
                      className={`p-3 rounded-xl border flex justify-between items-center gap-3 ${
                        n.read ? 'border-gray-50 bg-secondary/30' : 'border-accent/10 bg-accent/5'
                      }`}
                    >
                      <div className="text-xs">
                        <h5 className={`font-bold ${n.read ? 'text-gray-400' : 'text-primary'}`}>{n.title}</h5>
                        <p className="text-[10px] text-gray-500 mt-0.5">{n.message}</p>
                      </div>
                      {!n.read && (
                        <button 
                          onClick={() => markNotificationRead(n.id)}
                          className="text-[9px] font-bold text-accent uppercase tracking-widest hover:underline shrink-0"
                        >
                          Mark Read
                        </button>
                      )}
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <div className="text-xs font-semibold text-gray-400 italic text-center py-10">No alerts pending...</div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 bg-white border border-gray-100 p-6 rounded-3xl shadow-premium max-h-[300px] flex flex-col">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-400 mb-3.5">Recent Sourcing Enquiries</h4>
                <div className="flex-1 overflow-y-auto">
                  <table className="w-full text-xs font-semibold text-gray-600">
                    <tbody className="divide-y divide-gray-100">
                      {recentEnquiries.map((e) => {
                        const total = e.items.reduce((acc: number, item: any) => acc + (item.qty * item.price), 0);
                        return (
                          <tr key={e.id} className="hover:bg-secondary/20 transition-colors">
                            <td className="py-2.5 px-3 text-left">
                              <span className="font-bold text-primary block leading-tight">{e.companyName}</span>
                              <span className="text-[9px] text-gray-400 font-semibold">{e.shippingCity}, {e.shippingState}</span>
                            </td>
                            <td className="py-2.5 px-3 text-center">{e.items.length} Items</td>
                            <td className="py-2.5 px-3 text-right font-bold text-primary font-mono">₹{total.toLocaleString()}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && <ManageProducts />}

        {/* ENQUIRIES TAB */}
        {activeTab === 'quotes' && <ManageQuotes />}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && <SystemSettings />}

      </main>
      
    </div>
  );
};
