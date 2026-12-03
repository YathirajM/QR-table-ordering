'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import {
  QrCode,
  Download,
  Copy,
  Printer,
  Loader2,
} from 'lucide-react'
import Image from 'next/image'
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

export default function AdminQRCodesPage() {
  const [tables, setTables] = useState<Table[]>([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState<Set<string>>(new Set())
  const [previewQR, setPreviewQR] = useState<{ token: string; tableNumber: string; dataUrl: string } | null>(null)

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

  const handleGenerateQR = async (table: Table) => {
    setGenerating(prev => new Set(prev).add(table.id))
    try {
      const response = await fetch(`/api/admin/tables/${table.id}/qr`, { method: 'POST' })
      if (response.ok) {
        fetchTables()
        toast.success(`QR code generated for ${table.name}`)
      }
    } catch (error) {
      console.error('QR generation error:', error)
    } finally {
      setGenerating(prev => {
        const next = new Set(prev)
        next.delete(table.id)
        return next
      })
    }
  }

  const handlePreview = async (token: string, tableNumber: string) => {
    try {
      const dataUrl = await generateQRCode(`${window.location.origin}/qr/${token}`)
      setPreviewQR({ token, tableNumber, dataUrl })
    } catch (error) {
      console.error('Preview error:', error)
    }
  }

  const handleDownload = async (token: string, tableNumber: string) => {
    try {
      const dataUrl = await generateQRCode(`${window.location.origin}/qr/${token}`)
      const link = document.createElement('a')
      link.href = dataUrl
      link.download = `table-${tableNumber}-qr.png`
      link.click()
      toast.success('QR code downloaded')
    } catch (error) {
      console.error('Download error:', error)
    }
  }

  const handleCopy = (token: string) => {
    const url = `${window.location.origin}/qr/${token}`
    navigator.clipboard.writeText(url)
    toast.success('Link copied to clipboard')
  }

  const handlePrint = (dataUrl: string) => {
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>QR Code - Table</title>
            <style>
              body { display: flex; flex-direction: column; align-items: center; padding: 20px; font-family: system-ui; }
              h1 { margin-bottom: 20px; }
              img { max-width: 100%; height: auto; }
              .info { margin-top: 20px; text-align: center; color: #666; }
              @media print { .no-print { display: none; } }
            </style>
          </head>
          <body>
            <h1>Table QR Code</h1>
            <img src="${dataUrl}" alt="QR Code" />
            <div class="info">
              <p>Scan to view menu</p>
              <p>${window.location.origin}/qr/${previewQR?.token}</p>
            </div>
            <button class="no-print" onclick="window.print()" style="margin-top: 20px; padding: 10px 20px;">Print</button>
          </body>
        </html>
      `)
      printWindow.document.close()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <QrCode className="h-6 w-6" />
          QR Code Management
        </h1>
        <p className="text-muted-foreground">Generate and manage QR codes for tables</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Table QR Codes</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="p-8 text-center"><Loader2 className="h-8 w-8 mx-auto animate-spin" /></div>
          ) : tables.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <QrCode className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No tables configured</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {tables.map((table) => (
                <div key={table.id} className="p-4 border rounded-lg hover:bg-accent/50">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold">{table.name}</p>
                      <p className="text-sm text-muted-foreground">#{table.number} • {table.capacity} seats</p>
                    </div>
                    <Badge variant={table.isActive ? 'default' : 'secondary'}>
                      {table.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>

                  {table.qrToken?.token ? (
                    <div className="space-y-2">
                      <div className="relative aspect-square bg-white rounded-lg p-2">
                        <Image
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`${window.location.origin}/qr/${table.qrToken.token}`)}`}
                          alt={`QR for ${table.name}`}
                          width={150}
                          height={150}
                          className="mx-auto"
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => handlePreview(table.qrToken!.token, table.number)}
                        >
                          <QrCode className="h-4 w-4 mr-1" />
                          Preview
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleDownload(table.qrToken!.token, table.number)}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleCopy(table.qrToken!.token)}
                        >
                          <Copy className="h-4 w-4 mr-1" />
                          Copy Link
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex-1"
                          onClick={() => handlePrint(`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(`${window.location.origin}/qr/${table.qrToken!.token}`)}`)}
                        >
                          <Printer className="h-4 w-4 mr-1" />
                          Print
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      className="w-full"
                      onClick={() => handleGenerateQR(table)}
                      disabled={generating.has(table.id)}
                    >
                      {generating.has(table.id) ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <QrCode className="h-4 w-4 mr-2" />
                          Generate QR Code
                        </>
                      )}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Bulk Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline" onClick={async () => {
              for (const table of tables) {
                if (!table.qrToken) {
                  await fetch(`/api/admin/tables/${table.id}/qr`, { method: 'POST' })
                }
              }
              fetchTables()
              toast.success('QR codes generated for all tables')
            }}>
              <QrCode className="h-4 w-4 mr-2" />
              Generate All Missing QR Codes
            </Button>
            <Button variant="outline" onClick={async () => {
              for (const table of tables) {
                if (table.qrToken) {
                  await fetch(`/api/admin/tables/${table.id}/qr`, { method: 'POST' })
                }
              }
              fetchTables()
              toast.success('All QR codes regenerated')
            }}>
              <QrCode className="h-4 w-4 mr-2" />
              Regenerate All QR Codes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Preview Dialog */}
      <Dialog open={!!previewQR} onOpenChange={open => !open && setPreviewQR(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>QR Code Preview - Table {previewQR?.tableNumber}</DialogTitle>
          </DialogHeader>
          <DialogContent className="py-4 text-center">
            {previewQR && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg inline-block">
                  <Image
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(`${window.location.origin}/qr/${previewQR.token}`)}`}
                    alt="QR Code"
                    width={256}
                    height={256}
                  />
                </div>
                <p className="text-sm text-muted-foreground break-all">{window.location.origin}/qr/{previewQR.token}</p>
                <div className="flex gap-2 justify-center">
                  <Button variant="outline" onClick={() => handleDownload(previewQR.token, previewQR.tableNumber)}>
                    <Download className="h-4 w-4 mr-1" />
                    Download
                  </Button>
                  <Button variant="outline" onClick={() => handleCopy(previewQR.token)}>
                    <Copy className="h-4 w-4 mr-1" />
                    Copy Link
                  </Button>
                  <Button variant="outline" onClick={() => handlePrint(`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(`${window.location.origin}/qr/${previewQR.token}`)}`)}>
                    <Printer className="h-4 w-4 mr-1" />
                    Print
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
          <DialogFooter>
            <Button onClick={() => setPreviewQR(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}