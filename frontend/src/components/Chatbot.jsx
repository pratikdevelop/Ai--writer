import React from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { chatbotResponses } from '../data/mock';

const Chatbot = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState([
    {
      type: 'bot',
      text: 'Hi! I\'m here to help. Ask me anything about our AI writing assistant, pricing, features, or how it works!'
    }
  ]);
  const [input, setInput] = React.useState('');
  const messagesEndRef = React.useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('pricing')) {
      return chatbotResponses.find(r => r.question === 'pricing')?.answer;
    }
    if (lowerMessage.includes('how') && (lowerMessage.includes('work') || lowerMessage.includes('use'))) {
      return chatbotResponses.find(r => r.question === 'how it works')?.answer;
    }
    if (lowerMessage.includes('template')) {
      return chatbotResponses.find(r => r.question === 'templates')?.answer;
    }
    if (lowerMessage.includes('quality') || lowerMessage.includes('good') || lowerMessage.includes('accurate')) {
      return chatbotResponses.find(r => r.question === 'quality')?.answer;
    }
    if (lowerMessage.includes('support') || lowerMessage.includes('help') || lowerMessage.includes('contact')) {
      return chatbotResponses.find(r => r.question === 'support')?.answer;
    }
    
    return 'That\'s a great question! For detailed information, please check our documentation or contact our support team at support@aiwriter.com. You can also ask me about pricing, how it works, templates, quality, or support!';
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMessage = input.trim();
    setMessages([...messages, { type: 'user', text: userMessage }]);
    setInput('');
    
    // Simulate bot response
    setTimeout(() => {
      const response = findResponse(userMessage);
      setMessages(prev => [...prev, { type: 'bot', text: response }]);
    }, 800);
  };

  return (
    <div className="chatbot-widget">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div>
              <h3 style={{ margin: 0, fontSize: '1rem' }}>AI Assistant</h3>
              <p style={{ margin: 0, fontSize: '0.75rem', opacity: 0.8 }}>Ask me anything</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                padding: '0.25rem'
              }}
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.type}`}>
                {message.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          
          <div className="chatbot-input-container">
            <input
              type="text"
              className="chatbot-input"
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button className="chatbot-send" onClick={handleSend}>
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
      
      <button 
        className="chatbot-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};

export default Chatbot;