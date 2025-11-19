import React, { useState, useRef, useEffect } from 'react';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const iframeRef = useRef(null); // Create a ref for the iframe

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const chatbotUrl = "https://graphicbot.onrender.com/?widget=true"; 

  useEffect(() => {
    // When the chat window opens (isOpen becomes true)
    if (isOpen) {
      // Use a small delay to ensure the iframe is fully rendered and ready
      const timer = setTimeout(() => {
        if (iframeRef.current) {
          iframeRef.current.focus(); // Programmatically focus the iframe
          
          // Optionally, try to focus an input field inside the iframe
          // This part might be tricky due to cross-origin restrictions,
          // but sometimes sending a postMessage can help if your bot listens for it.
          // Example (if your bot supports it):
          // iframeRef.current.contentWindow.postMessage('focusInput', 'https://graphicbot.onrender.com');
        }
      }, 100); // Small delay (e.g., 100ms)

      return () => clearTimeout(timer); // Cleanup timeout
    }
  }, [isOpen]); // Run this effect whenever isOpen changes

  return (
    <div style={{ 
      position: 'fixed', 
      bottom: '20px', 
      right: '20px', 
      zIndex: 1000, 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'flex-end' 
    }}>
      
      {isOpen && (
        <div style={{
          width: '350px',
          height: '500px',
          marginBottom: '10px',
          borderRadius: '10px',
          overflow: 'hidden', 
        }}>
          <iframe 
            ref={iframeRef} // Attach the ref to the iframe
            src={chatbotUrl} 
            title="GraphicBot"
            style={{ width: '100%', height: '100%', border: 'none' }} 
            // Add allow="autoplay" if your bot has audio/video that needs to auto-play
            // This might also help with general focus/interaction
            allow="autoplay; fullscreen" 
          />
        </div>
      )}

      <button
        onClick={toggleChat}
        style={{
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontSize: '40px',
          color: '#007bff',
          padding: 0,
          lineHeight: 1,
          transition: 'transform 0.2s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isOpen ? '✖' : '💬'}
      </button>
    </div>
  );
};

export default ChatbotWidget;