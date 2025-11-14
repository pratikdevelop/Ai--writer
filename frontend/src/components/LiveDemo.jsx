import React from 'react';
import { demoTemplates } from '../data/mock';
import { Sparkles } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const LiveDemo = () => {
  const [selectedTemplate, setSelectedTemplate] = React.useState('blog');
  const [userInput, setUserInput] = React.useState('');
  const [output, setOutput] = React.useState('');
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleGenerate = async () => {
    if (!userInput.trim()) return;
    
    setIsGenerating(true);
    setOutput('');
    setError('');
    
    try {
      const response = await axios.post(`${API}/generate`, {
        template: selectedTemplate,
        prompt: userInput
      });
      
      setOutput(response.data.content);
    } catch (err) {
      console.error('Error generating content:', err);
      setError('Failed to generate content. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section id="demo" className="section">
      <div className="container">
        <div className="section-title">
          <h2 className="heading-1">Try It Yourself</h2>
          <p className="body-medium" style={{ marginTop: '0.75rem', color: 'var(--text-secondary)' }}>
            Experience the power of AI writing in real-time
          </p>
        </div>
        
        <div className="demo-container">
          <div className="demo-templates">
            {demoTemplates.map((template) => (
              <div
                key={template.id}
                className={`template-card ${selectedTemplate === template.id ? 'active' : ''}`}
                onClick={() => setSelectedTemplate(template.id)}
              >
                <h3 className="heading-3" style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>
                  {template.name}
                </h3>
                <p className="caption">
                  {template.description}
                </p>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: '1.5rem' }}>
            <label className="body-small" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
              What would you like to write about?
            </label>
            <input
              type="text"
              placeholder="e.g., the benefits of AI in content marketing"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
            />
          </div>
          
          <button 
            className="btn-primary" 
            onClick={handleGenerate}
            disabled={isGenerating || !userInput.trim()}
            style={{ 
              marginTop: '1rem', 
              width: '100%',
              opacity: isGenerating || !userInput.trim() ? 0.6 : 1,
              cursor: isGenerating || !userInput.trim() ? 'not-allowed' : 'pointer'
            }}
          >
            {isGenerating ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="loading"></span>
                Generating...
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={16} />
                Generate Content
              </span>
            )}
          </button>
          
          {error && (
            <div style={{ 
              marginTop: '1rem', 
              padding: '1rem', 
              background: '#fee', 
              borderRadius: '0.5rem',
              color: '#c33'
            }}>
              <p className="body-small">{error}</p>
            </div>
          )}
          
          {output && (
            <div className="demo-output">
              <p className="body-medium">{output}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LiveDemo;