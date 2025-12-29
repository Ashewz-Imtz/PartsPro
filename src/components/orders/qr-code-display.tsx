
'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Share2, Printer } from 'lucide-react';
import QRCode from 'qrcode.react';

interface QRCodeDisplayProps {
  value: string;
}

export function QRCodeDisplay({ value }: QRCodeDisplayProps) {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order QR Code</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <div className="rounded-lg bg-white p-4">
          <QRCode value={value} size={160} />
        </div>
        <div className="flex w-full gap-2">
          <Button variant="outline" className="w-full">
            <Share2 className="mr-2" /> Share
          </Button>
          <Button variant="outline" className="w-full" onClick={handlePrint}>
            <Printer className="mr-2" /> Print
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
