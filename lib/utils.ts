export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatCurrency(amount: number, currency = '₹'): string {
  return `${currency} ${amount.toFixed(2)}`;
}

export function formatTimeAgo(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - dateObj.getTime()) / 60000);

  if (diffInMinutes < 1) return 'just now';
  if (diffInMinutes === 1) return '1 min ago';
  if (diffInMinutes < 60) return `${diffInMinutes} mins ago`;

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} hours ago`;

  return `${Math.floor(diffInHours / 24)} days ago`;
}

export function generateOrderNumber(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 1000);
  return `ORD-${year}-${month}${day}-${random}`;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: 'bg-red-100 border-red-200 text-red-700',
    acknowledged: 'bg-teal-100 border-teal-200 text-teal-700',
    preparing: 'bg-amber-100 border-amber-200 text-amber-700',
    ready: 'bg-blue-100 border-blue-200 text-blue-700',
    served: 'bg-green-100 border-green-200 text-green-700',
    completed: 'bg-green-100 border-green-200 text-green-700',
    cancelled: 'bg-gray-100 border-gray-200 text-gray-700',
  };
  return colors[status] || 'bg-gray-100 border-gray-200 text-gray-700';
}

export function getPaymentStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: 'bg-amber-100 border-amber-200 text-amber-700',
    paid: 'bg-green-100 border-green-200 text-green-700',
    refunded: 'bg-red-100 border-red-200 text-red-700',
  };
  return colors[status] || 'bg-gray-100 border-gray-200 text-gray-700';
}

export function getTableStatusColor(status: string): string {
  const colors: Record<string, string> = {
    available: 'bg-green-100 border-green-200 text-green-700',
    occupied: 'bg-red-100 border-red-200 text-red-700',
    waiting: 'bg-amber-100 border-amber-200 text-amber-700',
    preparing: 'bg-blue-100 border-blue-200 text-blue-700',
    served: 'bg-slate-100 border-slate-200 text-slate-700',
  };
  return colors[status] || 'bg-gray-100 border-gray-200 text-gray-700';
}

export const User = null;
