'use client';

import { useState } from 'react';
import { QrCode, Plus, Download, RefreshCw, Edit, Trash2, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import QRCodeImage from '@/components/ui/qr-code';

// Mock Tables data
const tables = [
  { id: 't1', name: 'Table 1', number: '1', capacity: 4, status: 'occupied', qrCode: 'restaurant/table-1' },
  { id: 't2', name: 'Table 2', number: '2', capacity: 4, status: 'available', qrCode: 'restaurant/table-2' },
  { id: 't3', name: 'Table 3', number: '3', capacity: 6, status: 'waiting', qrCode: 'restaurant/table-3' },
  { id: 't4', name: 'Table 4', number: '4', capacity: 2, status: 'available', qrCode: 'restaurant/table-4' },
  { id: 't5', name: 'Table 5', number: '5', capacity: 4, status: 'preparing', qrCode: 'restaurant/table-5' },
];

export default function TablesPage() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTableName, setNewTableName] = useState('');
  const [newTableCapacity, setNewTableCapacity] = useState(4);
  const [newTableNumber, setNewTableNumber] = useState('');

  const handleAddTable = () => {
    // In real app, this creates in Supabase
    console.log('Adding table:', { name: newTableName, number: newTableNumber, capacity: newTableCapacity });
    setShowAddForm(false);
    setNewTableName('');
    setNewTableCapacity(4);
    setNewTableNumber('');
  };

  const handleDeleteTable = (id: string) => {
    // In real app, this deletes from Supabase
    console.log('Deleting table:', id);
  };

  const generateQRCode = (tableId: string) => {
    return `https://restaurant.example.com/table/${tableId}`;
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800">Table Management</h1>
          <p className="text-slate-500">Manage your restaurant tables and QR codes</p>
        </div>
        <Button
          onClick={() => setShowAddForm(true)}
          className="btn-gold"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Table
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <Users className="w-6 h-6 text-gold-500 mx-auto mb-1" />
            <div className="text-2xl font-bold text-terracotta-800">{tables.length}</div>
            <span className="text-xs text-slate-500">Total Tables</span>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {tables.filter(t => t.status === 'available').length}
            </div>
            <span className="text-xs text-slate-500">Available</span>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">
              {tables.filter(t => t.status === 'occupied').length}
            </div>
            <span className="text-xs text-slate-500">Occupied</span>
          </CardContent>
        </Card>
      </div>

      {/* Add Table Form */}
      {showAddForm && (
        <Card className="glass-card mb-6">
          <CardContent className="p-4">
            <h3 className="font-bold text-terracotta-800 mb-4">Add New Table</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm text-slate-500 mb-2">Table Number</label>
                <Input
                  value={newTableNumber}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTableNumber(e.target.value)}
                  placeholder="e.g., 6"
                />
              </div>
              <div>
                <label className="text-sm text-slate-500 mb-2">Capacity</label>
                <Input
                  type="number"
                  value={newTableCapacity}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTableCapacity(parseInt(e.target.value) || 4)}
                />
              </div>
              <div className="flex items-end space-x-2">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddTable} className="btn-gold">
                  Add Table
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tables Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tables.map((table) => (
          <Card key={table.id} className="glass-card">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-terracotta-800">{table.name}</h3>
                  <p className="text-sm text-slate-500">Capacity: {table.capacity} people</p>
                </div>
                <Badge
                  className={table.status === 'available' ? 'bg-green-100 text-green-700' :
                            table.status === 'waiting' ? 'bg-amber-100 text-amber-700' :
                            table.status === 'preparing' ? 'bg-blue-100 text-blue-700' :
                            'bg-red-100 text-red-700'}
                >
                  {table.status}
                </Badge>
              </div>

              {/* QR Code */}
              <div className="bg-white p-4 rounded-lg mb-4">
                <QRCodeImage
                  value={generateQRCode(table.id)}
                  size={120}
                />
                <p className="text-xs text-slate-500 text-center mt-2">
                  Scan to order
                </p>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
                <Button variant="outline" size="sm">
                  <RefreshCw className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteTable(table.id)}
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* QR Code Legend */}
      <Card className="glass-card mt-6">
        <CardHeader>
          <CardTitle>QR Code Instructions</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="text-sm text-slate-600 space-y-2">
            <li>• Place QR codes at each table (laminated or on stands)</li>
            <li>• Customers scan to view the menu and place orders</li>
            <li>• Each QR code links to a specific table number</li>
            <li>• Table removal preserves all historical order data</li>
            <li>• New tables automatically generate unique QR codes</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}