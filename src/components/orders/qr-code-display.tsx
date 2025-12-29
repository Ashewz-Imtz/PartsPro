
'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Share2, Printer } from 'lucide-react';
import QRCode from 'react-qr-code';

interface QRCodeDisplayProps {
  value: string;
}

export function QRCodeDisplay({ value }: QRCodeDisplayProps) {
  const printQRCode = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const qrCodeSVG = document.getElementById('order-qrcode')?.outerHTML;
      if (qrCodeSVG) {
        printWindow.document.write(`
          <html>
            <head><title>Print QR Code</title></head>
            <body style="text-align: center; margin-top: 50px;">
              <h2>Order Details QR Code</h2>
              ${qrCodeSVG}
              <script>
                window.onload = function() {
                  window.print();
                  window.close();
                };
              </script>
            </body>
          </html>
        `);
        printWindow.document.close();
      }
    }
  };

  const shareQRCode = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Order Details',
          text: 'Scan the QR code to see the order details.',
          url: value,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that do not support navigator.share
      navigator.clipboard.writeText(value);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order QR Code</CardTitle>
        <CardDescription>
          Scan to view order status and details on any device.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-4">
        <div className="bg-white p-4 rounded-md">
            <QRCode value={value} size={160} id="order-qrcode" />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={shareQRCode}>
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button variant="outline" size="sm" onClick={printQRCode}>
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
