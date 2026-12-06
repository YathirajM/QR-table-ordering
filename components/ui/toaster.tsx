'use client';

import { Toast, ToastViewport, ToastProvider, ToastTitle, ToastDescription } from '@radix-ui/react-toast';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Toaster() {
  return (
    <ToastProvider>
      <ToastViewport className="fixed bottom-0 z-50 mx-auto flex flex-col gap-4 max-w-screen-lg p-4" />
    </ToastProvider>
  );
}
