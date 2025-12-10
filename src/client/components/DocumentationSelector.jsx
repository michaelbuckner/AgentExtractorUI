import React, { useState, useEffect } from 'react';
import { display, value } from '../utils/fields.js';
import './DocumentationSelector.css';

export default function DocumentationSelector({ service, onGenerate, loading }) {
  const [selectedType, setSelectedType] = useState('');
  const [records, setRecords] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState('');
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [error, setError] = useState('');

  // Load records when type changes
  useEffect(() => {
    if (!selectedType) {
      setRecords([]);
      setSelectedRecord('');
      return;
    }

    setLoadingRecords(true);
    setError('');
    
    const loadRecords = async () => {
      try {
        let records;
        if (selectedType === 'agent') {
          records = await service.getAIAgents();
        } else if (selectedType === 'usecase') {
          records = await service.getAgenticWorkflows();
        }
        
        setRecords(records || []);
        setSelectedRecord('');
      } catch (err) {
        setError(`Failed to load ${selectedType === 'agent' ? 'AI Agents' : 'Agentic Workflows'}: ${err.message}`);
        setRecords([]);
      } finally {
        setLoadingRecords(false);
      }
    };

    loadRecords();
  }, [selectedType, service]);

  const handleGenerate = () => {
    if (!selectedType || !selectedRecord) {
      setError('Please select both a type and a record');
      return;
    }
    
    const selectedRecordData = records.find(r => value(r.sys_id) === selectedRecord);
    onGenerate(selectedType, selectedRecord, selectedRecordData);
  };

  return (
    <div className="documentation-selector">
      <div className="selector-header">
        <h1>AI Agent Documentation Generator</h1>
        <p>Generate comprehensive documentation for AI Agents and Agentic Workflows</p>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="form-section">
        <label htmlFor="type-select">Select Documentation Type:</label>
        <select 
          id="type-select"
          value={selectedType} 
          onChange={(e) => setSelectedType(e.target.value)}
          disabled={loading}
        >
          <option value="">-- Choose Type --</option>
          <option value="agent">AI Agent</option>
          <option value="usecase">Agentic Workflow</option>
        </select>
      </div>

      {selectedType && (
        <div className="form-section">
          <label htmlFor="record-select">
            Select {selectedType === 'agent' ? 'AI Agent' : 'Agentic Workflow'}:
          </label>
          
          {loadingRecords ? (
            <div className="loading-spinner">
              Loading {selectedType === 'agent' ? 'AI Agents' : 'Agentic Workflows'}...
            </div>
          ) : (
            <select 
              id="record-select"
              value={selectedRecord} 
              onChange={(e) => setSelectedRecord(e.target.value)}
              disabled={loading}
            >
              <option value="">-- Choose {selectedType === 'agent' ? 'AI Agent' : 'Agentic Workflow'} --</option>
              {records.map(record => (
                <option key={value(record.sys_id)} value={value(record.sys_id)}>
                  {display(record.name)}
                  {display(record.description) && ` - ${display(record.description).substring(0, 50)}${display(record.description).length > 50 ? '...' : ''}`}
                </option>
              ))}
            </select>
          )}
          
          {!loadingRecords && records.length === 0 && (
            <div className="no-records">
              No {selectedType === 'agent' ? 'AI Agents' : 'Agentic Workflows'} found
            </div>
          )}
        </div>
      )}

      <div className="form-section">
        <button 
          className="generate-btn"
          onClick={handleGenerate}
          disabled={loading || !selectedType || !selectedRecord}
        >
          {loading ? 'Generating Documentation...' : 'Generate Documentation'}
        </button>
      </div>
    </div>
  );
}