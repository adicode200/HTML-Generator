
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Editor from 'react-simple-code-editor';
import { highlight, languages } from 'prismjs/components/prism-core';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';
import { Copy, Check, Code2 } from 'lucide-react';

function CodeEditorPanel({ selectedComponent, editorCode, setEditorCode, handleUpdate, userSessionId }) {
  const [copied, setCopied] = React.useState(false);
  const isCreator = selectedComponent && selectedComponent.sessionId === userSessionId;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(editorCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // Format HTML code with proper indentation
  const formatHTML = (html) => {
    try {
      let formatted = '';
      let indent = 0;
      const tab = '  ';

      html.split(/>\s*</).forEach((node) => {
        if (node.match(/^\/\w/)) indent--;
        formatted += tab.repeat(indent) + '<' + node + '>\r\n';
        if (node.match(/^<?\w[^>]*[^\/]$/) && !node.startsWith("input") && !node.startsWith("br") && !node.startsWith("img") && !node.startsWith("hr") && !node.startsWith("meta") && !node.startsWith("link")) indent++;
      });

      return formatted.substring(1, formatted.length - 3);
    } catch (e) {
      return html;
    }
  };

  const handleFormat = () => {
    const formatted = formatHTML(editorCode);
    setEditorCode(formatted);
  };

  const highlightCode = (code) => {
    try {
      return highlight(code, languages.markup || languages.html, 'html');
    } catch (e) {
      return code;
    }
  };

  return (
    <Card className="flex flex-col shadow-lg border-slate-200 overflow-hidden h-full">
      <CardHeader className="flex-row justify-between items-center bg-gradient-to-r from-slate-800 to-slate-900 border-b p-4">
        <div className="flex-1 min-w-0">
          <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-xl">💻</span>
            {selectedComponent ? selectedComponent.name : "HTML Editor"}
          </CardTitle>
          <CardDescription className="pt-1 text-slate-300 truncate text-sm">
            {selectedComponent ? selectedComponent.prompt : "Select a component to view its code"}
          </CardDescription>
        </div>
        <div className="flex gap-2 ml-4 flex-shrink-0">
          {selectedComponent && isCreator && (
            <Button
              onClick={handleFormat}
              variant="outline"
              size="sm"
              className="bg-slate-700 border-slate-600 hover:bg-slate-600 text-white"
            >
              <Code2 className="w-4 h-4 mr-1" />
              Format
            </Button>
          )}
          {selectedComponent && (
            <Button
              onClick={handleCopy}
              variant="outline"
              size="sm"
              className="bg-slate-700 border-slate-600 hover:bg-slate-600 text-white"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-1" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-1" />
                  Copy
                </>
              )}
            </Button>
          )}
          {isCreator && (
            <Button
              onClick={handleUpdate}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold shadow-md"
              size="sm"
            >
              <span className="mr-1">💾</span>
              Save
            </Button>
          )}
          {selectedComponent && !isCreator && (
            <span className="text-xs text-amber-500 bg-amber-950 px-3 py-1.5 rounded-md border border-amber-800 flex items-center">
              🔒 Read-only
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-0 overflow-hidden relative">
        {selectedComponent ? (
          <div className="absolute inset-0 overflow-auto">
            <Editor
              value={editorCode}
              onValueChange={setEditorCode}
              highlight={highlightCode}
              padding={20}
              className="min-h-full w-full font-mono text-sm leading-relaxed"
              style={{
                backgroundColor: '#0f172a',
                color: '#e2e8f0',
                fontFamily: '"Fira Code", "JetBrains Mono", "Consolas", monospace',
              }}
              disabled={!isCreator}
              textareaClassName="focus:outline-none"
              preClassName="language-html"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50">
            <span className="text-6xl mb-4">📝</span>
            <p className="text-lg font-medium">Select a component to view its code</p>
            <p className="text-sm mt-2">or create a new one to get started</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default CodeEditorPanel;