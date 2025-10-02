// ============================================================
// File: components/Sidebar.jsx
// ============================================================
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Settings, ChevronDown } from 'lucide-react';

function Sidebar({
  isLoading,
  recent,
  library,
  sortOrder,
  setSortOrder,
  searchTerm,
  setSearchTerm,
  handleStarClick,
  setSelectedComponent,
  selectedComponent,
  newPrompt,
  setNewPrompt,
  handleCreate,
  isGenerating,
  selectedFramework,
  setSelectedFramework,
  includeJS,
  setIncludeJS,
  jsLibraries,
  setJsLibraries,
  showSettings,
  setShowSettings
}) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey && newPrompt.trim() && !isGenerating) {
      handleCreate();
    }
  };

  const frameworks = [
    { id: 'tailwind', name: 'Tailwind CSS', emoji: '🎨' },
    { id: 'bootstrap', name: 'Bootstrap', emoji: '🅱️' },
    { id: 'vanilla', name: 'Vanilla CSS', emoji: '🍦' }
  ];

  const availableLibraries = [
    { id: 'aos', name: 'AOS Animations' },
    { id: 'gsap', name: 'GSAP' },
    { id: 'chartjs', name: 'Chart.js' },
    { id: 'threejs', name: 'Three.js' }
  ];

  const toggleLibrary = (libId) => {
    setJsLibraries(prev =>
      prev.includes(libId) ? prev.filter(id => id !== libId) : [...prev, libId]
    );
  };

  const renderList = (list) => list.map(gen => (
    <div
      key={gen._id}
      onClick={() => setSelectedComponent(gen)}
      className={`group flex justify-between items-center p-3 rounded-xl cursor-pointer mb-2 transition-all duration-300 ${
        selectedComponent?._id === gen._id
          ? 'bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-500 shadow-lg scale-[1.02]'
          : 'hover:bg-gradient-to-r hover:from-slate-50 hover:to-slate-100 border-2 border-transparent hover:border-slate-200 hover:shadow-md hover:scale-[1.01]'
      }`}
    >
      <div className="flex-1 min-w-0">
        <span className="font-semibold text-slate-800 block truncate text-sm">{gen.name}</span>
        <span className="text-xs text-slate-500 block truncate mt-1">{gen.prompt}</span>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => handleStarClick(e, gen._id)}
        className="ml-2 flex-shrink-0 hover:bg-yellow-50 transition-all duration-200 hover:scale-110 px-2 h-8"
      >
        <span className="text-lg">{gen.stars > 0 ? '⭐' : '☆'}</span>
        <span className="font-semibold text-slate-700 text-xs ml-1">{gen.stars}</span>
      </Button>
    </div>
  ));

  return (
    <aside className="w-[380px] border-r bg-gradient-to-b from-white to-slate-50 shadow-xl flex flex-col">
      {/* Header */}
      <div className="p-5 border-b bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-white opacity-10 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.3),transparent)]"></div>
        <div className="relative z-10">
          <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <span className="text-3xl">⚡</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
              SyntaxUI
            </span>
          </h1>
          <p className="text-blue-100 text-xs font-medium">AI-Powered HTML Generator</p>
        </div>
      </div>
      {/* Search & Filter */}
      <div className="p-3 border-b bg-gradient-to-r from-slate-50 to-blue-50">
        <Input
          type="text"
          placeholder="🔍 Search components..."
          className="mb-2 bg-white border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 shadow-sm text-sm h-9"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex gap-2">
          <Button
            variant={sortOrder === 'recent' ? 'default' : 'outline'}
            onClick={() => setSortOrder('recent')}
            className={`flex-1 text-xs cursor-pointer transition-all duration-200 h-8 ${
              sortOrder === 'recent' 
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:shadow-lg' 
                : 'bg-white border border-slate-300 hover:bg-slate-100 hover:border-blue-300'
            }`}
            size="sm"
          >
            🕐 Recent
          </Button>
          <Button
            variant={sortOrder === 'alphabetical' ? 'default' : 'outline'}
            onClick={() => setSortOrder('alphabetical')}
            className={`flex-1 text-xs cursor-pointer transition-all duration-200 h-8 ${
              sortOrder === 'alphabetical' 
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:shadow-lg' 
                : 'bg-white border border-slate-300 hover:bg-slate-100 hover:border-blue-300'
            }`}
            size="sm"
          >
            🔤 A-Z
          </Button>
        </div>
      </div>
      {/* List Section */}
      <div className="overflow-y-auto flex-grow p-3 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-32 text-slate-500">
            <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent mb-3"></div>
            <p className="text-sm font-medium">Loading components...</p>
          </div>
        ) : (
          <>
            {sortOrder === 'recent' && recent.length > 0 && (
              <section className="mb-5">
                <h3 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 flex items-center">
                  <span className="mr-2">📌</span> Recent
                </h3>
                {renderList(recent)}
              </section>
            )}
            <section>
              <h3 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 flex items-center">
                <span className="mr-2">📚</span> Library
              </h3>
              {library.length > 0 ? (
                renderList(library)
              ) : (
                <div className="text-center py-12">
                  <div className="text-5xl mb-3 opacity-20">📦</div>
                  <p className="text-slate-400 text-sm">
                    {searchTerm ? 'No components found' : 'No components yet. Create one below!'}
                  </p>
                </div>
              )}
            </section>
          </>
        )}
      </div>
      {/* Settings Panel */}
      <div className="border-t p-3 bg-slate-50">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowSettings(!showSettings)}
          className="w-full justify-between text-slate-700 hover:bg-slate-200 text-xs h-8"
        >
          <span className="flex items-center">
            <Settings className="w-3 h-3 mr-2" />
            Generation Settings
          </span>
          <ChevronDown className={`w-3 h-3 transition-transform ${showSettings ? 'rotate-180' : ''}`} />
        </Button>
                
        {showSettings && (
          <div className="mt-3 space-y-3 p-3 bg-white rounded-lg border border-slate-200">
            {/* Framework Selection */}
            <div>
              <label className="text-xs font-semibold text-slate-700 mb-2 block">CSS Framework</label>
              <div className="grid grid-cols-3 gap-2">
                {frameworks.map(fw => (
                  <Button
                    key={fw.id}
                    variant={selectedFramework === fw.id ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedFramework(fw.id)}
                    className={`text-xs cursor-pointer transition-all h-auto py-2 ${
                      selectedFramework === fw.id
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                        : 'hover:bg-slate-100'
                    }`}
                  >
                    <span className="block text-sm">{fw.emoji}</span>
                    <span className="block text-[10px] mt-1">{fw.name}</span>
                  </Button>
                ))}
              </div>
            </div>
            {/* JavaScript Toggle */}
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">Include JavaScript</label>
              <Button
                variant={includeJS ? 'default' : 'outline'}
                size="sm"
                onClick={() => setIncludeJS(!includeJS)}
                className={`text-xs cursor-pointer h-7 ${
                  includeJS
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                    : 'hover:bg-slate-100'
                }`}
              >
                {includeJS ? '✓ Enabled' : 'Disabled'}
              </Button>
            </div>
            {/* JS Libraries */}
            {includeJS && (
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-2 block">JS Libraries</label>
                <div className="space-y-1">
                  {availableLibraries.map(lib => (
                    <Button
                      key={lib.id}
                      variant={jsLibraries.includes(lib.id) ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => toggleLibrary(lib.id)}
                      className={`w-full text-xs cursor-pointer justify-start h-7 ${
                        jsLibraries.includes(lib.id)
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                          : 'hover:bg-slate-100'
                      }`}
                    >
                      {jsLibraries.includes(lib.id) ? '✓ ' : ''}{lib.name}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Prompt Input */}
      <div className="border-t p-3 bg-gradient-to-br from-slate-50 to-blue-50 shadow-inner">
        <div className="mb-2 relative">
          <Textarea
            placeholder="✨ Describe your HTML page (e.g., 'Create a modern landing page with gradient background and contact form')"
            value={newPrompt}
            onChange={e => setNewPrompt(e.target.value)}
            onKeyDown={handleKeyPress}
            className="min-h-[80px] max-h-[80px] resize-none bg-white border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 shadow-sm overflow-y-auto pr-3 text-sm"
            disabled={isGenerating}
          />
          <div className="absolute bottom-2 right-2 text-[10px] text-slate-400 bg-white px-2 py-0.5 rounded shadow-sm">
            Ctrl + Enter
          </div>
        </div>
        <Button
          className={`w-full font-semibold shadow-lg transition-all duration-300 cursor-pointer text-sm h-10 ${
            isGenerating || !newPrompt.trim()
              ? 'bg-slate-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
          }`}
          onClick={handleCreate}
          disabled={isGenerating || !newPrompt.trim()}
        >
          {isGenerating ? (
            <>
              <span className="animate-spin mr-2">⚙️</span>
              Generating Magic...
            </>
          ) : (
            <>
              <span className="mr-2">✨</span>
              Generate HTML Page
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}
export default Sidebar;