"use client";

import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';

export default function AdminUsers() {
  return (
    <div className="flex h-screen">
      <AdminSidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader 
          title="Users" 
          subtitle="Manage platform users"
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="bg-card/30 backdrop-blur-sm border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">User Management</h3>
            <p className="text-gray-400">User management functionality will be implemented here.</p>
          </div>
        </main>
      </div>
    </div>
  );
}
