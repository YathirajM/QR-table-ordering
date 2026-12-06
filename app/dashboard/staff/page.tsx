'use client';

import { useState } from 'react';
import { Users, Plus, Mail, Phone, Shield, Trash2, UserCheck, UserX } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const staff = [
  { id: 's1', name: 'Arjun Mehta', email: 'arjun@luxurydine.com', role: 'owner', active: true, phone: '+91 98765 43210' },
  { id: 's2', name: 'Priya Sharma', email: 'priya@luxurydine.com', role: 'manager', active: true, phone: '+91 98765 43211' },
  { id: 's3', name: 'Rohan Verma', email: 'rohan@luxurydine.com', role: 'waiter', active: true, phone: '+91 98765 43212' },
  { id: 's4', name: 'Kavya Nair', email: 'kavya@luxurydine.com', role: 'kitchen_staff', active: true, phone: '+91 98765 43213' },
  { id: 's5', name: 'Dev Patel', email: 'dev@luxurydine.com', role: 'waiter', active: false, phone: '+91 98765 43214' },
];

const roleColors: Record<string, string> = {
  owner: 'bg-gold-100 text-gold-700',
  manager: 'bg-purple-100 text-purple-700',
  waiter: 'bg-blue-100 text-blue-700',
  kitchen_staff: 'bg-amber-100 text-amber-700',
};

export default function StaffPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800">Staff Management</h1>
          <p className="text-slate-500">Manage your team and their permissions</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="btn-gold">
          <Plus className="w-4 h-4 mr-2" />
          Add Staff
        </Button>
      </div>

      {showForm && (
        <Card className="glass-card mb-6">
          <CardContent className="p-6">
            <h3 className="font-bold text-terracotta-800 mb-4">New Staff Member</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Full Name</Label>
                <Input placeholder="Employee name" />
              </div>
              <div>
                <Label>Email</Label>
                <Input type="email" placeholder="email@restaurant.com" />
              </div>
              <div>
                <Label>Phone</Label>
                <Input type="tel" placeholder="+91 ..." />
              </div>
              <div>
                <Label>Role</Label>
                <select className="h-10 w-full rounded-full border border-gold-200 bg-white px-4 text-sm">
                  <option value="waiter">Waiter</option>
                  <option value="kitchen_staff">Kitchen Staff</option>
                  <option value="manager">Manager</option>
                  <option value="owner">Owner</option>
                </select>
              </div>
              <div className="md:col-span-2 flex items-end space-x-2">
                <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
                <Button className="btn-gold">Add Staff</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="glass-card">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gold-50/70 border-b border-gold-200">
                <tr className="text-sm text-terracotta-700">
                  <th className="px-4 py-3 text-left font-semibold">Name</th>
                  <th className="px-4 py-3 text-left font-semibold">Contact</th>
                  <th className="px-4 py-3 text-left font-semibold">Role</th>
                  <th className="px-4 py-3 text-left font-semibold">Status</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {staff.map(member => (
                  <tr key={member.id} className="border-b border-gold-100 last:border-0 hover:bg-gold-50/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center">
                        <div className="w-9 h-9 gold-gradient rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="font-medium text-terracotta-800">{member.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      <div className="flex items-center"><Mail className="w-3 h-3 mr-1" />{member.email}</div>
                      <div className="flex items-center text-slate-400"><Phone className="w-3 h-3 mr-1" />{member.phone}</div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge className={roleColors[member.role]}>
                        <Shield className="w-3 h-3 mr-1" />
                        {member.role.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      {member.active
                        ? <Badge className="bg-green-100 text-green-700"><UserCheck className="w-3 h-3 mr-1" />Active</Badge>
                        : <Badge className="bg-slate-100 text-slate-500"><UserX className="w-3 h-3 mr-1" />Inactive</Badge>}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}