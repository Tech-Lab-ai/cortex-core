'use client';

import { useState, useEffect } from 'react';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';

export default function HealthCheck() {
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch('/health');
        if (response.ok) {
          const data = await response.json();
          if (data.status === 'ok') {
            setStatus('ok');
          } else {
            setStatus('error');
          }
        } else {
          setStatus('error');
        }
      } catch (error) {
        setStatus('error');
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const statusConfig = {
    loading: { text: 'Checking...', className: 'bg-gray-500' },
    ok: { text: 'Online', className: 'bg-green-500' },
    error: { text: 'Offline', className: 'bg-red-500' },
  };

  return (
    <div className="flex items-center gap-2 ml-auto">
      <div
        className={cn(
          'w-3 h-3 rounded-full animate-pulse',
          statusConfig[status].className
        )}
      ></div>
      <Badge
        variant="outline"
        className={cn({
          'text-green-600 border-green-200': status === 'ok',
          'text-red-600 border-red-200': status === 'error',
          'text-gray-600 border-gray-200': status === 'loading',
        })}
      >
        {statusConfig[status].text}
      </Badge>
    </div>
  );
}
