import React, { useState, useEffect } from 'react';
import { mockDb, initDb } from '../../db/mockDb';
import { useApp } from '../../context/AppContext';
import { Database, FileJson, RotateCcw, Save, ShieldAlert, Sparkles, Upload } from 'lucide-react';

export const SystemSettings: React.FC = () => {
  const { showToast } = useApp();
  const [settings, setSettings] = useState({
    companyName: 'Bindal International',
    seoTitle: "India's Trusted B2B Wholesale Partner | Bindal International",
    seoDescription: 'Premium bulk supplier of kitchenware, organizers, daily utilities, and electronics for Amazon & Flipkart sellers across India.',
    moqEnabled: true,
    maintenanceMode: false,
    version: '1.2.0'
  });

  useEffect(() => {
    setSettings(mockDb.getSettings());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    mockDb.saveSettings(settings);
    showToast('Enterprise configurations updated.', 'success');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setSettings(prev => ({ ...prev, [name]: checked }));
  };

  // DB Backup
  const handleBackup = () => {
    const backupJson = mockDb.backupDb();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(backupJson);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Bindal_DB_Backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Database Backup file generated and downloaded.', 'success');
  };

  // DB Restore
  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        const success = mockDb.restoreDb(text);
        if (success) {
          showToast('Database restored successfully! Re-syncing catalog...', 'success');
          setTimeout(() => {
            window.location.reload();
          }, 1500);
        } else {
          showToast('Failed to restore database. Invalid schema structure.', 'error');
        }
      };
      reader.readAsText(file);
    }
  };

  // Factory reset
  const handleResetFactory = () => {
    if (window.confirm('WARNING: This will delete all custom products, blogs, quotes, and dealer accounts, reverting all records to default factory settings. Proceed?')) {
      initDb(true); // Force seed
      showToast('Database successfully restored to default factory seeds.', 'success');
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
  };

  return (
    <div className="text-left w-full">
      <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-5">
        <div>
          <h3 className="text-xl font-extrabold text-primary tracking-tight">System Settings & Data Core</h3>
          <p className="text-xs text-gray-500 mt-1 font-semibold">Modify enterprise portals global SEO descriptors, download backups, or restore seed arrays.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* SETTINGS FORM (LEFT) */}
        <form onSubmit={handleSave} className="lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-6.5 shadow-premium flex flex-col gap-6">
          <h4 className="font-extrabold text-sm text-primary uppercase tracking-wide flex items-center gap-2 border-b border-gray-100 pb-2">
            <Sparkles size={16} className="text-accent" />
            <span>Portal Metadata & Sourcing Limits</span>
          </h4>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Enterprise Name</label>
            <input
              type="text"
              name="companyName"
              value={settings.companyName}
              onChange={handleInputChange}
              className="bg-secondary border border-gray-100 rounded-xl py-2.5 px-3.5 text-xs font-semibold focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Global Google SEO Meta Title</label>
            <input
              type="text"
              name="seoTitle"
              value={settings.seoTitle}
              onChange={handleInputChange}
              className="bg-secondary border border-gray-100 rounded-xl py-2.5 px-3.5 text-xs font-semibold focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Google Meta Description Snippet</label>
            <textarea
              name="seoDescription"
              rows={3}
              value={settings.seoDescription}
              onChange={handleInputChange}
              className="bg-secondary border border-gray-100 rounded-xl py-2.5 px-3.5 text-xs font-semibold focus:outline-none resize-none"
            />
          </div>

          {/* Toggle buttons */}
          <div className="flex flex-col gap-3 pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-primary block">Enforce Bulk MOQ Constraints</span>
                <span className="text-[10px] text-gray-400 font-semibold">Block cart addition if unit count is lower than product MOQ limits.</span>
              </div>
              <input
                type="checkbox"
                name="moqEnabled"
                checked={settings.moqEnabled}
                onChange={handleCheckboxChange}
                className="w-10 h-5 accent-accent cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div>
                <span className="text-xs font-bold text-primary block">Maintenance Mode</span>
                <span className="text-[10px] text-gray-400 font-semibold">Redirect public layout to "Site Under Construction" screen.</span>
              </div>
              <input
                type="checkbox"
                name="maintenanceMode"
                checked={settings.maintenanceMode}
                onChange={handleCheckboxChange}
                className="w-10 h-5 accent-accent cursor-pointer"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary hover:bg-accent text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Save size={14} />
            <span>Save Settings</span>
          </button>
        </form>

        {/* DATABASE TOOLS (RIGHT) */}
        <div className="lg:col-span-5 bg-white border border-gray-100 rounded-3xl p-6.5 shadow-premium text-left flex flex-col gap-6">
          <h4 className="font-extrabold text-sm text-primary uppercase tracking-wide flex items-center gap-2 border-b border-gray-100 pb-2">
            <Database size={16} className="text-accent" />
            <span>Database Backup & Recovery</span>
          </h4>

          <p className="text-xs text-gray-500 font-medium leading-relaxed">
            Backup and restore the simulated LocalStorage database state. This allows exporting your products, quotes, and dealer applications to files, or restoring catalog backups.
          </p>

          <div className="flex flex-col gap-3">
            {/* Backup */}
            <button
              onClick={handleBackup}
              className="w-full bg-secondary hover:bg-gray-200 text-primary py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 border border-gray-200"
            >
              <FileJson size={14} />
              <span>Export Database Backup</span>
            </button>

            {/* Restore */}
            <div className="relative w-full bg-secondary hover:bg-gray-200 text-primary py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 border border-gray-200 cursor-pointer">
              <input
                type="file"
                accept=".json"
                onChange={handleRestore}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <Upload size={14} />
              <span>Restore DB from JSON File</span>
            </div>
          </div>

          {/* Danger zone factory reset */}
          <div className="border-t border-gray-100 pt-6">
            <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest block mb-3">Critical Action Zone</span>
            
            <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex flex-col gap-3">
              <div className="flex gap-2 items-start text-xs text-red-800 font-semibold leading-normal">
                <ShieldAlert size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                <span>Restoring default seeds deletes all modifications, quotes, newly created items, and blog articles instantly.</span>
              </div>
              
              <button
                onClick={handleResetFactory}
                className="bg-red-500 hover:bg-red-600 text-white py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw size={13} />
                <span>Reset to Factory Seeds</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
