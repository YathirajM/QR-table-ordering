'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

export default function QRCodeImage({
  value,
  size = 120,
  className,
}: {
  value: string;
  size?: number;
  className?: string;
}) {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    QRCode.toDataURL(value, { width: size * 2, margin: 1 })
      .then(setDataUrl)
      .catch(() => setDataUrl(''));
  }, [value, size]);

  if (!dataUrl) {
    return (
      <div
        className={`bg-slate-100 rounded-lg flex items-center justify-center ${className || ''}`}
        style={{ width: size, height: size }}
      >
        <span className="text-xs text-slate-400">QR...</span>
      </div>
    );
  }

  return (
    <img
      src={dataUrl}
      alt={`QR code: ${value}`}
      width={size}
      height={size}
      className={className}
    />
  );
}
