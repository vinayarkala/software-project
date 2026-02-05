import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const FloatingChat = ({ isOpen = false }) => {
  const [isChatOpen, setIsChatOpen] = useState(isOpen);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! How can I help you today?",
      sender: 'support',
      timestamp: new Date()?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleToggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  const handleSendMessage = () => {
    if (message?.trim()) {
      const newMessage = {
        id: messages?.length + 1,
        text: message,
        sender: 'user',
        timestamp: new Date()?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages([...messages, newMessage]);
      setMessage('');
      
      // Simulate typing indicator
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const supportResponse = {
          id: messages?.length + 2,
          text: "Thank you for your message. A team member will respond shortly.",
          sender: 'support',
          timestamp: new Date()?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, supportResponse]);
      }, 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {isChatOpen && (
        <div className="mb-4 w-80 h-96 bg-card border border-border rounded-lg shadow-elevation-3 flex flex-col animate-slide-in">
          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-primary text-primary-foreground rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <Icon name="MessageCircle" size={16} color="white" />
              </div>
              <div>
                <h3 className="font-medium text-sm">Support Chat</h3>
                <p className="text-xs opacity-90">We're here to help</p>
              </div>
            </div>
            <button
              onClick={handleToggleChat}
              className="p-1 hover:bg-primary-foreground/20 rounded transition-colors duration-150"
            >
              <Icon name="X" size={16} color="white" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages?.map((msg) => (
              <div
                key={msg?.id}
                className={`flex ${msg?.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    msg?.sender === 'user' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground'
                  }`}
                >
                  <p>{msg?.text}</p>
                  <p className={`text-xs mt-1 ${
                    msg?.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground/70'
                  }`}>
                    {msg?.timestamp}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-muted text-muted-foreground px-3 py-2 rounded-lg text-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border">
            <div className="flex space-x-2">
              <textarea
                value={message}
                onChange={(e) => setMessage(e?.target?.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 resize-none border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                rows="1"
              />
              <Button
                variant="default"
                size="icon"
                onClick={handleSendMessage}
                disabled={!message?.trim()}
              >
                <Icon name="Send" size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Chat Toggle Button */}
      <button
        onClick={handleToggleChat}
        className="w-14 h-14 bg-accent text-accent-foreground rounded-full shadow-elevation-2 hover:shadow-elevation-3 transition-all duration-200 flex items-center justify-center group"
      >
        <Icon 
          name={isChatOpen ? "X" : "MessageCircle"} 
          size={24} 
          color="white"
          className="group-hover:scale-110 transition-transform duration-150"
        />
      </button>
    </div>
  );
};

export default FloatingChat;