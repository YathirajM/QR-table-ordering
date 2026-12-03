'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import {
  Plus,
  Edit,
  Trash2,
  Loader2,
  Table as TableIcon,
  QrCode,
  Download,
  Copy,
} from 'lucide-react'
import { generateQRCode } from '@/lib/qr'
import { toast } from 'sonner'

interface Table {
  id: string
  name: string
  number: string
  capacity: number
  isActive: boolean
  qrToken: { token: string } | null
}

export default function AdminTablesPage() {
  const [tables, setTables] = useState<Table[]>([])
  const [loading, setLoading] = useState(true)
  const [generatingQR, setGeneratingQR] = useState<string | null>(null)

  // Form states
  const [tableForm, setTableForm] = useState({
    name: '',
    number: '',
    capacity: 4,
    isActive: true,
  })
  const [editingTable, setEditingTable] = useState<Table | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchTables()
  }, [])

  const fetchTables = async () => {
    try {
      const response = await fetch('/api/admin/tables')
      if (response.ok) {
        const data = await response.json()
        setTables(data.tables)
      }
    } catch (error) {
      console.error('Fetch error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const url = editingTable ? `/api/admin/tables/${editingTable.id}` : '/api/admin/tables'
      const method = editingTable ? 'PATCH' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tableForm),
      })

      if (response.ok) {
        fetchTables()
        setEditingTable(null)
        setTableForm({ name: '', number: '', capacity: 4, isActive: true })
        toast.success(editingTable ? 'Table updated' : 'Table created')
      }
    } catch (error) {
      console.error('Submit error:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this table?')) return
    try {
      await fetch(`/api/admin/tables/${id}`, { method: 'DELETE' })
      fetchTables()
      toast.success('Table deleted')
    } catch (error) {
      console.error('Delete error:', error)
    }
  }

  const handleEdit = (table: Table) => {
    setEditingTable(table)
    setTableForm({
      name: table.name,
      number: table.number,
      capacity: table.capacity,
      isActive: table.isActive,
    })
  }

  const handleGenerateQR = async (tableId: string) => {
    setGeneratingQR(tableId)
    try {
      const response = await fetch(`/api/admin/tables/${tableId}/qr`, { method: 'POST' })
      if (response.ok) {
        fetchTables()
        toast.success('QR code generated')
      }
    } catch (error) {
      console.error('QR generation error:', error)
    } finally {
      setGeneratingQR(null)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard')
  }

  const downloadQR = async (token: string, tableNumber: string) => {
    try {
      const qrDataUrl = await generateQRCode(`${window.location.origin}/qr/${token}`)
      const link = document.createElement('a')
      link.href = qrDataUrl
      link.download = `table-${tableNumber}-qr.png`
      link.click()
    } catch (error) {
      console.error('Download error:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <TableIcon className="h-6 w-6" />
          Table Management
        </h1>
        <Button onClick={() => setEditingTable(null)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Table
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 text-center"><Loader2 className="h-8 w-8 mx-auto animate-spin" /></div>
          ) : tables.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <TableIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No tables configured</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="p-4 text-left">Table</th>
                    <th className="p-4 text-left">Capacity</th>
                    <th className="p-4 text-left">Status</th>
                    <th className="p-4 text-left">QR Code</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {tables.map((table) => (
                    <tr key={table.id} className="hover:bg-accent/50">
                      <td className="p-4">
                        <p className="font-medium">{table.name}</p>
                        <p className="text-sm text-muted-foreground">#{table.number}</p>
                      </td>
                      <td className="p-4">{table.capacity} seats</td>
                      <td className="p-4">
                        <Badge variant={table.isActive ? 'default' : 'secondary'}>
                          {table.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="p-4">
                        {table.qrToken ? (
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => downloadQR(table.qrToken!.token, table.number)}
                            >
                              <Download className="h-4 w-4 mr-1" />
                              Download
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(`${window.location.origin}/qr/${table.qrToken!.token}`)}
                            >
                              <Copy className="h-4 w-4 mr-1" />
                              Copy Link
                            </Button>
                          </div>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleGenerateQR(table.id)}
                            disabled={generatingQR === table.id}
                          >
                            {generatingQR === table.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <>
                                <QrCode className="h-4 w-4 mr-1" />
                                Generate QR
                              </>
                            )}
                          </Button>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(table)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(table.id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Table Form Dialog */}
      <Dialog open={!!editingTable} onOpenChange={open => !open && setEditingTable(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingTable ? 'Edit Table' : 'Add Table'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <DialogContent className="py-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="tableName">Table Name *</Label>
                  <Input id="tableName" value={tableForm.name} onChange={e => setTableForm(prev => ({ ...prev, name: e.target.value }))} required />
                </div>
                <div>
                  <Label htmlFor="tableNumber">Table Number *</Label>
                  <Input id="tableNumber" value={tableForm.number} onChange={e => setTableForm(prev => ({ ...prev, number: e.target.value }))} required />
                </div>
                <div>
                  <Label htmlFor="tableCapacity">Capacity</Label>
                  <Input id="tableCapacity" type="number" min="1" max="20" value={tableForm.capacity} onChange={e => setTableForm(prev => ({ ...prev, capacity: parseInt(e.target.value) }))} />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="tableActive"
                    checked={tableForm.isActive}
                    onChange={e => setTableForm(prev => ({ ...prev, isActive: e.target.checked }))}
                    className="h-4 w-4"
                  />
                  <Label htmlFor="tableActive">Active</Label>
                </div>
              </div>
            </DialogContent>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditingTable(null)}>Cancel</Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}