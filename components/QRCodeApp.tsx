import React, { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Link as LinkIcon, Printer } from 'lucide-react';

export const QRCodeApp: React.FC = () => {
  const [url, setUrl] = useState<string>('');
  const qrRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        const pngFile = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        downloadLink.download = "qrcode.png";
        downloadLink.href = pngFile;
        downloadLink.click();
      };
      img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
    }
  };

  const handlePrint = () => {
    const printWindow = window.open('', '', 'height=600,width=800');
    const svg = qrRef.current?.innerHTML;
    
    if (printWindow && svg) {
        printWindow.document.write('<html><head><title>QR Code</title>');
        printWindow.document.write('</head><body style="display:flex; justify-content:center; align-items:center; height:100vh;">');
        printWindow.document.write(svg);
        printWindow.document.write('<div style="margin-top:20px; font-size: 20px;">' + url + '</div>');
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center max-w-2xl mx-auto p-6 space-y-8 animate-fade-in-up">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-indigo-700">QR 코드 생성기</h2>
        <p className="text-slate-500">URL을 입력하면 즉시 QR 코드가 생성됩니다.</p>
      </div>

      <div className="w-full relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <LinkIcon className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-4 py-4 border-2 border-indigo-100 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-lg"
          placeholder="https://www.example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center space-y-6">
        <div ref={qrRef} className="p-4 bg-white rounded-xl">
            {url ? (
                <QRCodeSVG 
                    value={url} 
                    size={256} 
                    level={"H"}
                    includeMargin={true}
                />
            ) : (
                <div className="w-64 h-64 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                    <span className="text-sm">URL을 입력하세요</span>
                </div>
            )}
        </div>
        
        {url && (
          <div className="flex space-x-4">
            <button 
                onClick={handleDownload}
                className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg font-medium"
            >
              <Download className="w-5 h-5" />
              <span>저장하기</span>
            </button>
            <button 
                onClick={handlePrint}
                className="flex items-center space-x-2 px-6 py-3 bg-white text-indigo-700 border border-indigo-200 rounded-xl hover:bg-indigo-50 transition-colors shadow-sm font-medium"
            >
              <Printer className="w-5 h-5" />
              <span>인쇄하기</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
