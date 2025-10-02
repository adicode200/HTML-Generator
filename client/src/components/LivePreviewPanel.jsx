import React, { useEffect, useRef, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw, Monitor, Smartphone, Tablet } from 'lucide-react';

function LivePreviewPanel({ selectedComponent, editorCode }) {
  const iframeRef = useRef(null);
  const [key, setKey] = useState(0);
  const [error, setError] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [previewMode, setPreviewMode] = useState('desktop'); // desktop, tablet, mobile

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe || !selectedComponent) return;

    const timer = setTimeout(() => {
      try {
        setError(null);
        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

        // Clear previous content
        iframeDoc.open();
        iframeDoc.write(editorCode);
        iframeDoc.close();

        // Add error listener to iframe
        iframe.contentWindow.addEventListener('error', (e) => {
          console.error('Preview runtime error:', e);
          setError('JavaScript error in preview. Check console for details.');
        });

      } catch (error) {
        console.error('Failed to render preview:', error);
        setError('Failed to render preview. Please check your HTML code.');
      }
    }, 300); // Debounce to avoid too many rerenders

    return () => clearTimeout(timer);
  }, [editorCode, selectedComponent, key]);

  useEffect(() => {
    setKey(prev => prev + 1);
    setError(null);
  }, [selectedComponent]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setKey(prev => prev + 1);
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const getPreviewWidth = () => {
    switch (previewMode) {
      case 'mobile':
        return '375px';
      case 'tablet':
        return '768px';
      case 'desktop':
      default:
        return '100%';
    }
  };

  return (
    <Card className="flex flex-col shadow-lg border-slate-200 overflow-hidden h-full">
      <CardHeader className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 border-b p-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-xl">👁️</span>
            Live Preview
          </CardTitle>
          {selectedComponent && (
            <div className="flex gap-2">
              <div className="flex gap-1 bg-white/10 rounded-lg p-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setPreviewMode('mobile')}
                  className={`px-2 py-1 h-8 transition-all ${
                    previewMode === 'mobile'
                      ? 'bg-white text-indigo-600'
                      : 'text-white hover:bg-white/20'
                  }`}
                  title="Mobile View (375px)"
                >
                  <Smartphone className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setPreviewMode('tablet')}
                  className={`px-2 py-1 h-8 transition-all ${
                    previewMode === 'tablet'
                      ? 'bg-white text-indigo-600'
                      : 'text-white hover:bg-white/20'
                  }`}
                  title="Tablet View (768px)"
                >
                  <Tablet className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setPreviewMode('desktop')}
                  className={`px-2 py-1 h-8 transition-all ${
                    previewMode === 'desktop'
                      ? 'bg-white text-indigo-600'
                      : 'text-white hover:bg-white/20'
                  }`}
                  title="Desktop View"
                >
                  <Monitor className="w-4 h-4" />
                </Button>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRefresh}
                className="text-white hover:bg-white/20 px-3 py-1 h-8"
                disabled={isRefreshing}
                title="Refresh Preview"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 relative overflow-hidden bg-slate-100">
        {selectedComponent ? (
          error ? (
            <div className="flex flex-col items-center justify-center h-full text-red-500 bg-red-50">
              <span className="text-4xl mb-4">⚠️</span>
              <p className="text-lg font-medium mb-2">{error}</p>
              <Button
                onClick={handleRefresh}
                variant="outline"
                size="sm"
                className="mt-2"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            </div>
          ) : (
            <div className="w-full h-full flex items-start justify-center overflow-auto p-4">
              <div
                className="transition-all duration-300 shadow-xl"
                style={{
                  width: getPreviewWidth(),
                  height: previewMode === 'desktop' ? '100%' : 'auto',
                  minHeight: previewMode !== 'desktop' ? '100%' : 'auto',
                }}
              >
                <iframe
                  key={key}
                  ref={iframeRef}
                  title="Live Preview"
                  sandbox="allow-scripts allow-forms allow-modals allow-popups allow-same-origin"
                  className="w-full bg-white border-0 rounded-lg"
                  style={{
                    width: '100%',
                    height: previewMode === 'desktop' ? '100%' : '100vh',
                    border: 'none',
                    overflow: 'auto',
                    minHeight: '100%',
                  }}
                />
              </div>
            </div>
          )
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50">
            <span className="text-6xl mb-4">🖼️</span>
            <p className="text-lg font-medium">Preview will appear here</p>
            <p className="text-sm mt-2">Select or create a component to see it live</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default LivePreviewPanel;