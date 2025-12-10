import React, { useState, useMemo } from 'react';
import { DocumentationService } from './services/DocumentationService.js';
import DocumentationSelector from './components/DocumentationSelector.jsx';

export default function App() {
  const service = useMemo(() => new DocumentationService(), []);
  const [loading, setLoading] = useState(false);
  const [documentation, setDocumentation] = useState('');
  const [error, setError] = useState('');
  const [selectedInfo, setSelectedInfo] = useState(null);

  const handleGenerate = async (type, sysId, recordData) => {
    setLoading(true);
    setError('');
    setDocumentation('');
    
    try {
      const result = await service.generateDocumentation(type, sysId, {
        presentationMode: true,
        standalone: true
      });
      
      // Debug: Log the result to see what we're getting
      console.log('API Response type:', typeof result);
      console.log('API Response:', result);
      
      // Handle the case where result might be an object with the HTML nested
      let html;
      if (typeof result === 'string') {
        html = result;
      } else if (result && typeof result.result === 'string') {
        html = result.result;
      } else if (result && result.html) {
        html = result.html;
      } else {
        console.error('Unexpected result format:', result);
        throw new Error('Received unexpected response format from server');
      }
      
      setDocumentation(html);
      setSelectedInfo({
        type: type === 'agent' ? 'AI Agent' : 'Agentic Workflow',
        name: recordData ? recordData.name?.display_value || recordData.name : 'Unknown'
      });
    } catch (err) {
      setError(`Failed to generate documentation: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setDocumentation('');
    setError('');
    setSelectedInfo(null);
  };

  if (documentation) {
    // Debug: Check what we're about to render
    console.log('About to render documentation:', typeof documentation, documentation.substring(0, 100));
    
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ 
          padding: '10px 20px', 
          background: '#f5f5f5', 
          borderBottom: '1px solid #ddd',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <strong>Documentation Generated:</strong> {selectedInfo?.type} - {selectedInfo?.name}
          </div>
          <button 
            onClick={handleReset}
            style={{
              padding: '8px 16px',
              background: '#82D35E',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Generate New Documentation
          </button>
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          {typeof documentation === 'string' ? (
            <iframe
              srcDoc={documentation}
              style={{ 
                width: '100%', 
                height: '100%', 
                border: 'none'
              }}
              title="Generated Documentation"
            />
          ) : (
            <div style={{ padding: '20px', background: '#fff5f5', color: '#c53030' }}>
              <h3>Error: Invalid documentation format</h3>
              <p>Expected string, got: {typeof documentation}</p>
              <pre style={{ fontSize: '12px', marginTop: '10px' }}>
                {JSON.stringify(documentation, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      {error && (
        <div style={{
          background: '#fff5f5',
          border: '1px solid #fed7d7',
          color: '#c53030',
          padding: '12px 16px',
          borderRadius: '6px',
          margin: '20px',
          fontWeight: '500'
        }}>
          {error}
        </div>
      )}
      
      <DocumentationSelector 
        service={service} 
        onGenerate={handleGenerate} 
        loading={loading}
      />
    </div>
  );
}