// ============================================================
// File: App.jsx
// ============================================================
import React, { useState, useEffect, useMemo } from 'react';
import { getGenerations, createGeneration, starGeneration, updateGeneration } from './services/api';
import { getSessionId } from './utils/session';
import Sidebar from './components/Sidebar';
import CodeEditorPanel from './components/CodeEditorPanel';
import LivePreviewPanel from './components/LivePreviewPanel';
import { Button } from '@/components/ui/button';
import { Maximize2, Settings, Columns, Code2, Eye } from 'lucide-react';
import 'prismjs/themes/prism-okaidia.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [allGenerations, setAllGenerations] = useState([]);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('recent');
  const [userSessionId] = useState(getSessionId());
  const [editorCode, setEditorCode] = useState('');
  const [newPrompt, setNewPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [viewMode, setViewMode] = useState('split');
  const [selectedFramework, setSelectedFramework] = useState('tailwind');
  const [includeJS, setIncludeJS] = useState(true);
  const [jsLibraries, setJsLibraries] = useState([]);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const fetchGenerations = async () => {
      try {
        const data = await getGenerations();
        if (Array.isArray(data)) {
          setAllGenerations(data);
          if (data.length > 0 && !selectedComponent) {
            setSelectedComponent(data[0]);
          }
        } else {
          setAllGenerations([]);
          console.error("API did not return an array:", data);
        }
      } catch (error) {
        console.error("Failed to fetch generations", error);
        setAllGenerations([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchGenerations();
  }, []);

  useEffect(() => {
    setEditorCode(selectedComponent ? selectedComponent.generatedCode : '');
  }, [selectedComponent]);

  const handleStarClick = async (e, id) => {
    e.stopPropagation();
    const updated = await starGeneration(id);
    setAllGenerations(prev => prev.map(gen => (gen._id === id ? updated : gen)));
    if (selectedComponent?._id === id) {
      setSelectedComponent(updated);
    }
  };

  const handleCreate = async () => {
    if (!newPrompt.trim()) return alert('Please enter a prompt');
    setIsGenerating(true);
    try {
      const newGen = await createGeneration(
        newPrompt,
        userSessionId,
        selectedFramework,
        includeJS,
        jsLibraries
      );
      setAllGenerations(prev => [newGen, ...prev]);
      setNewPrompt('');
      setSelectedComponent(newGen);
    } catch (error) {
      alert('Failed to generate component. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUpdate = async () => {
    if (!selectedComponent) return alert('No component selected');
    try {
      const updated = await updateGeneration(selectedComponent._id, editorCode, userSessionId);
      setAllGenerations(prev => prev.map(gen => (gen._id === selectedComponent._id ? updated : gen)));
      setSelectedComponent(updated);
      alert('Component updated successfully!');
    } catch (error) {
      alert('Error: You are not the creator of this component.');
    }
  };

  const handleOpenPreview = () => {
    const previewWindow = window.open('', '_blank', 'width=1200,height=800');
    if (previewWindow) {
      previewWindow.document.write(editorCode);
      previewWindow.document.close();
    }
  };

  const { recent, library } = useMemo(() => {
    const filtered = allGenerations.filter(gen => {
      const nameMatch = (gen?.name?.toLowerCase() || '').includes(searchTerm.toLowerCase());
      const promptMatch = (gen?.prompt?.toLowerCase() || '').includes(searchTerm.toLowerCase());
      return nameMatch || promptMatch;
    });
    if (sortOrder === 'alphabetical') {
      filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      return { recent: [], library: filtered };
    }
    return {
      recent: filtered.slice(0, 5),
      library: filtered.slice(5),
    };
  }, [allGenerations, searchTerm, sortOrder]);

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 font-sans">
      <Sidebar
        isLoading={isLoading}
        recent={recent}
        library={library}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleStarClick={handleStarClick}
        setSelectedComponent={setSelectedComponent}
        selectedComponent={selectedComponent}
        newPrompt={newPrompt}
        setNewPrompt={setNewPrompt}
        handleCreate={handleCreate}
        isGenerating={isGenerating}
        selectedFramework={selectedFramework}
        setSelectedFramework={setSelectedFramework}
        includeJS={includeJS}
        setIncludeJS={setIncludeJS}
        jsLibraries={jsLibraries}
        setJsLibraries={setJsLibraries}
        showSettings={showSettings}
        setShowSettings={setShowSettings}
      />
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-gradient-to-r from-white via-slate-50 to-blue-50 border-b px-6 py-3 flex items-center justify-between shadow-sm">
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'split' ? 'default' : 'outline'}
              onClick={() => setViewMode('split')}
              size="sm"
              className={`text-xs font-medium cursor-pointer transition-all duration-200 ${
                viewMode === 'split'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:shadow-lg'
                  : 'hover:bg-slate-100 hover:border-blue-300'
              }`}
            >
              <Columns className="w-3 h-3 mr-1" />
              Split View
            </Button>
            <Button
              variant={viewMode === 'editor' ? 'default' : 'outline'}
              onClick={() => setViewMode('editor')}
              size="sm"
              className={`text-xs font-medium cursor-pointer transition-all duration-200 ${
                viewMode === 'editor'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:shadow-lg'
                  : 'hover:bg-slate-100 hover:border-blue-300'
              }`}
            >
              <Code2 className="w-3 h-3 mr-1" />
              Editor
            </Button>
            <Button
              variant={viewMode === 'preview' ? 'default' : 'outline'}
              onClick={() => setViewMode('preview')}
              size="sm"
              className={`text-xs font-medium cursor-pointer transition-all duration-200 ${
                viewMode === 'preview'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:shadow-lg'
                  : 'hover:bg-slate-100 hover:border-blue-300'
              }`}
            >
              <Eye className="w-3 h-3 mr-1" />
              Preview
            </Button>
          </div>
          {selectedComponent && (
            <Button
              onClick={handleOpenPreview}
              size="sm"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white cursor-pointer shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <Maximize2 className="w-3 h-3 mr-2" />
              Open in New Tab
            </Button>
          )}
        </div>
        <div className="flex-1 p-4 grid gap-4 overflow-hidden" style={{
          gridTemplateColumns: viewMode === 'split' ? '1fr 1fr' : '1fr',
          gridTemplateRows: '1fr'
        }}>
          {(viewMode === 'split' || viewMode === 'editor') && (
            <CodeEditorPanel
              selectedComponent={selectedComponent}
              editorCode={editorCode}
              setEditorCode={setEditorCode}
              handleUpdate={handleUpdate}
              userSessionId={userSessionId}
            />
          )}
          {(viewMode === 'split' || viewMode === 'preview') && (
            <LivePreviewPanel
              selectedComponent={selectedComponent}
              editorCode={editorCode}
            />
          )}
        </div>
      </main>
    </div>
  );
}
export default App;