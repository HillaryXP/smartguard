import React, { useEffect, useRef, useState } from 'react';
import { X, Camera } from 'lucide-react';

const BarcodeScanner = ({ onScan, onClose }) => {
  const html5QrRef   = useRef(null);
  const isRunningRef = useRef(false);
  const isMountedRef = useRef(true);
  const [error, setError] = useState(null);
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    isMountedRef.current = true;

    const safeStop = async () => {
      const scanner = html5QrRef.current;
      if (!scanner || !isRunningRef.current) return;
      isRunningRef.current = false;
      try {
        await scanner.stop();
        scanner.clear?.();
      } catch (err) {
        // Ignore if already stopped
      }
    };

    const startScanner = async () => {
      try {
        const { Html5Qrcode } = await import('html5-qrcode');
        if (!isMountedRef.current) return;

        const scanner = new Html5Qrcode('barcode-reader');
        html5QrRef.current = scanner;

        // Try to get camera
        await scanner.start(
          { facingMode: 'environment' },
          {
            fps: 15, // Higher FPS for faster scanning
            qrbox: { width: 280, height: 150 },
            aspectRatio: 1.777778,
            disableFlip: false,
            verbose: false
          },
          (decodedText) => {
            // Successful scan - vibrate for feedback
            if (navigator.vibrate) {
              navigator.vibrate(100);
            }
            safeStop().finally(() => {
              if (isMountedRef.current) onScan(decodedText);
            });
          },
          (errorMessage) => {
            // Ignore per-frame errors - this is normal when no barcode found
          }
        );

        if (isMountedRef.current) {
          isRunningRef.current = true;
          setScanning(true);
        } else {
          isRunningRef.current = true;
          safeStop();
        }
      } catch (err) {
        console.error('Scanner error:', err);
        setError(err.message || 'Camera not accessible');
        isRunningRef.current = false;
        setScanning(false);
      }
    };

    startScanner();

    return () => {
      isMountedRef.current = false;
      safeStop();
    };
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', background: 'rgba(0,0,0,.85)', backdropFilter: 'blur(6px)', animation: 'fadeIn 0.18s ease' }}>
      <div className="k-card anim-fade-up scanner-modal" style={{ width: '100%', maxWidth: '420px', borderRadius: '16px', padding: 0, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '18px 22px', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="icon-wrap icon-wrap-tinted" style={{ width: 36, height: 36 }}>
              <Camera size={16} />
            </div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--color-text-primary)' }}>Scan Barcode</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Point your camera at a product barcode</p>
            </div>
          </div>
          <button onClick={onClose}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '6px', borderRadius: '6px', display: 'flex', transition: 'color 150ms, background 150ms, transform 150ms' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-text-primary)'; e.currentTarget.style.background = 'var(--color-bg-elevated)'; e.currentTarget.style.transform = 'scale(1.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-text-muted)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'scale(1)'; }}>
            <X size={18} />
          </button>
        </div>

        {/* Scanner viewport */}
        <div style={{ padding: '22px', background: 'var(--color-bg-base)' }}>
          {error ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <Camera size={48} style={{ color: 'var(--color-text-muted)', marginBottom: 12, opacity: 0.5 }} />
              <p style={{ color: '#f87171', fontSize: '0.875rem', marginBottom: 8 }}>{error}</p>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>Please allow camera access or use manual entry</p>
            </div>
          ) : (
            <>
              <div id="barcode-reader" style={{ borderRadius: '8px', overflow: 'hidden', minHeight: '200px' }} />
              <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '14px' }}>
                {scanning ? '📷 Point camera at barcode - hold steady' : '⏳ Starting camera...'}
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: '14px 22px', borderTop: '1px solid var(--color-border)' }}>
          <button onClick={onClose} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default BarcodeScanner;