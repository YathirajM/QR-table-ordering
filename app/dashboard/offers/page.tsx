'use client';

import { useState } from 'react';
import { Gift, Plus, Edit, Trash2, Clock, Percent, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const offers = [
  {
    id: 'o1',
    title: 'Happy Hour 20% Off',
    description: 'Evening discount on all beverages',
    type: 'percentage',
    value: 20,
    expires: '2024-12-31',
    active: true,
    usage: 145,
  },
  {
    id: 'o2',
    title: '₹200 Off Weekday Lunch',
    description: 'Fixed discount on lunch orders above ₹1500',
    type: 'fixed',
    value: 200,
    expires: '2024-12-15',
    active: true,
    usage: 62,
  },
  {
    id: 'o3',
    title: 'New Year Special 15%',
    description: 'Celebration discount across menu',
    type: 'percentage',
    value: 15,
    expires: '2025-01-05',
    active: false,
    usage: 0,
  },
];

export default function OffersPage() {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('percentage');
  const [value, setValue] = useState('');

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800">Offers & Discounts</h1>
          <p className="text-slate-500">Create promotions that show instantly in the customer menu</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="btn-gold">
          <Plus className="w-4 h-4 mr-2" />
          Create Offer
        </Button>
      </div>

      {showForm && (
        <Card className="glass-card mb-6">
          <CardContent className="p-6">
            <h3 className="font-bold text-terracotta-800 mb-4">New Offer</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Title</Label>
                <Input value={title} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)} placeholder="Diwali Special 25% Off" />
              </div>
              <div>
                <Label>Type</Label>
                <select
                  value={type}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setType(e.target.value)}
                  className="h-10 w-full rounded-full border border-gold-200 bg-white px-4 text-sm"
                >
                  <option value="percentage">Percentage Discount</option>
                  <option value="fixed">Fixed Amount Off</option>
                  <option value="coupon">Coupon Code</option>
                </select>
              </div>
              <div>
                <Label>Value</Label>
                <Input type="number" value={value} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)} placeholder={type === 'percentage' ? '25' : '200'} />
              </div>
              <div className="flex items-end space-x-2">
                <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
                <Button className="btn-gold">Create</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {offers.map(offer => (
          <Card key={offer.id} className="glass-card">
            <CardContent className="p-5">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
                  <Gift className="w-5 h-5 text-white" />
                </div>
                <Badge className={offer.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}>
                  {offer.active ? 'Active' : 'Inactive'}
                </Badge>
              </div>
              <h3 className="font-bold text-terracotta-800 mb-1">{offer.title}</h3>
              <p className="text-sm text-slate-500 mb-3">{offer.description}</p>
              <div className="flex items-center justify-between text-sm mb-4">
                <span className="flex items-center text-gold-600 font-bold">
                  {offer.type === 'percentage' ? <Percent className="w-4 h-4 mr-1" /> : <Tag className="w-4 h-4 mr-1" />}
                  {offer.type === 'percentage' ? `${offer.value}%` : `₹ ${offer.value}`}
                </span>
                <span className="flex items-center text-slate-400 text-xs">
                  <Clock className="w-3 h-3 mr-1" />
                  {offer.usage} used
                </span>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button variant="ghost" size="sm">
                  <Trash2 className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}