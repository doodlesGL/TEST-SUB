
import React, { useRef, useEffect, useState } from 'react';
import { Camera, X, RefreshCw } from 'lucide-react';

interface CameraModalProps {
  onCapture: (imageData: string) => void;
  onClose: () => void;
}

const CameraModal: React.FC<CameraModalProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 400 }, height: { ideal: 400 } },
          audio: false,
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        setError("Could not access camera. Please check permissions.");
      }
    }

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      if (context) {
        // Set canvas to a square for avatar
        const size = Math.min(video.videoWidth, video.videoHeight);
        canvas.width = size;
        canvas.height = size;
        
        // Draw from the center of the video
        const startX = (video.videoWidth - size) / 2;
        const startY = (video.videoHeight - size) / 2;
        
        context.drawImage(video, startX, startY, size, size, 0, 0, size, size);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        onCapture(dataUrl);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm glass-panel rounded-3xl p-6 border-cyan-500/50 relative overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-gaming text-cyan-400 text-sm tracking-widest uppercase">ID Verification</h2>
          <button onClick={onClose} className="p-2 text-zinc-500 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {error ? (
          <div className="aspect-square bg-zinc-900 rounded-2xl flex flex-col items-center justify-center p-6 text-center">
            <p className="text-red-400 text-sm font-medium mb-4">{error}</p>
            <button 
              onClick={onClose}
              className="px-4 py-2 bg-zinc-800 rounded-lg text-xs font-gaming uppercase tracking-widest"
            >
              Back to Base
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="aspect-square relative rounded-2xl overflow-hidden border-2 border-zinc-800 bg-black">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover mirror"
                style={{ transform: 'scaleX(-1)' }}
              />
              {/* Camera Overlays */}
              <div className="absolute inset-0 border-[40px] border-black/20 pointer-events-none"></div>
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-cyan-400"></div>
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-cyan-400"></div>
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-cyan-400"></div>
            </div>

            <canvas ref={canvasRef} className="hidden" />

            <div className="flex gap-4">
              <button 
                onClick={capturePhoto}
                className="flex-1 py-4 bg-cyan-500 text-black rounded-xl font-gaming font-bold tracking-widest neon-glow-cyan flex items-center justify-center gap-2 active:scale-95 transition-transform"
              >
                <Camera size={20} />
                CAPTURE
              </button>
            </div>
            
            <p className="text-[10px] text-zinc-500 text-center uppercase tracking-widest font-bold">
              Secure biometric scan in progress...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CameraModal;
