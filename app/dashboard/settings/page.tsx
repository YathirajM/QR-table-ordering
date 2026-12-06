'use client';

import { useState } from 'react';
import {
  Settings as SettingsIcon,
  Save,
  Upload,
  Store,
  Clock,
  IndianRupee,
  Moon,
  Sun,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useTheme } from 'next-themes';
import { useEffect } from 'react';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState('Luxury Dine');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [address, setAddress] = useState('123 Marine Drive, Mumbai');
  const [currency, setCurrency] = useState('₹');
  const [taxRate, setTaxRate] = useState('5');
  const [serviceCharge, setServiceCharge] = useState('10');

  useEffect(() => setMounted(true), []);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-terracotta-800">Restaurant Settings</h1>
        <p className="text-slate-500">Configure your restaurant profile and preferences</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Profile */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Store className="w-5 h-5 mr-2 text-gold-500" />
              Restaurant Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Restaurant Name</Label>
              <Input value={name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />
            </div>
            <div>
              <Label>Phone</Label>
              <Input value={phone} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)} />
            </div>
            <div>
              <Label>Address</Label>
              <Input value={address} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAddress(e.target.value)} />
            </div>
            <div>
              <Label>Logo</Label>
              <Button variant="outline" className="w-full border-gold-200">
                <Upload className="w-4 h-4 mr-2" />
                Upload Logo
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Financial */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <IndianRupee className="w-5 h-5 mr-2 text-gold-500" />
              Tax & Charges
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Currency</Label>
              <Input value={currency} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCurrency(e.target.value)} />
            </div>
            <div>
              <Label>Tax Rate (%)</Label>
              <Input type="number" value={taxRate} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTaxRate(e.target.value)} />
            </div>
            <div>
              <Label>Service Charge (%)</Label>
              <Input type="number" value={serviceCharge} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setServiceCharge(e.target.value)} />
            </div>
            <div>
              <Label>Opening Hours</Label>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <Input placeholder="11:00 AM" />
                <span className="text-slate-400">to</span>
                <Input placeholder="11:00 PM" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card className="glass-card md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <SettingsIcon className="w-5 h-5 mr-2 text-gold-500" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 bg-gold-50/50 rounded-lg">
              <div>
                <div className="font-medium text-terracotta-800">Dark Mode</div>
                <div className="text-sm text-slate-500">Toggle between light and dark dashboard theme</div>
              </div>
              {mounted && (
                <Button
                  variant="outline"
                  className="border-gold-200"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />}
                  {theme === 'dark' ? 'Light' : 'Dark'}
                </Button>
              )}
            </div>
            <div className="mt-4 flex justify-end">
              <Button className="btn-gold">
                <Save className="w-4 h-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}