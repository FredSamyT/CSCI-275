'use client';
import { useState, useEffect, useRef } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm ClinicFlow Assistant. How can I help you with appointments, patients, or doctor schedules today?",
      sender: 'bot'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Enhanced response logic with more functionalities
  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Greetings
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hi there! 👋 I'm here to help you with ClinicFlow. What can I assist you with today?";
    }
    
    // Appointment related
    if (message.includes('appointment') || message.includes('schedule')) {
      return "📅 **Appointments**: \n• To schedule: Go to Appointments → Book Appointment\n• To view: Appointments → View All\n• To manage: Click on any appointment to edit details\n• Quick filter by date, doctor, or status";
    }
    
    if (message.includes('cancel') && message.includes('appointment')) {
      return "❌ **Cancel Appointment**: \n1. Go to Appointments\n2. Find the appointment\n3. Click 'Cancel'\n4. Confirm cancellation\n\nThe system will automatically notify the patient via email/SMS.";
    }
    
    if (message.includes('reschedule')) {
      return "🔄 **Reschedule Appointment**: \n1. Find the appointment in Appointments\n2. Click 'Edit' or 'Reschedule'\n3. Select new date/time\n4. Save changes\n\nPatient will receive an update notification.";
    }
    
    // Patient related
    if (message.includes('patient') || message.includes('record')) {
      return "👤 **Patient Records**: \n• Search: Use search bar in Patients section\n• View: Click on patient name for full details\n• Edit: Click 'Edit' on patient profile\n• Add: Click 'Add New Patient'\n• Filter by: Name, phone, email, or ID";
    }
    
    if (message.includes('new patient') || message.includes('add patient')) {
      return "➕ **New Patient**: \n1. Go to Patients section\n2. Click 'Add New Patient'\n3. Fill required fields: Name, Phone, Email\n4. Add medical history (optional)\n5. Save - system generates Patient ID automatically";
    }
    
    // Doctor related
    if (message.includes('doctor') || message.includes('availability')) {
      return "👨‍⚕️ **Doctor Schedules**: \n• View all doctors in 'Doctors' section\n• Click on doctor to see schedule\n• Check availability for specific dates\n• See booked vs available slots\n• Set working hours for each doctor";
    }
    
    // Reports and analytics
    if (message.includes('report') || message.includes('analytics') || message.includes('stats')) {
      return "📊 **Reports & Analytics**: \n• Daily appointments report\n• Patient visit statistics\n• Doctor performance metrics\n• Revenue reports\n• Visit trends and patterns\n\nGo to Reports section for detailed analytics.";
    }
    
    // System help and shortcuts
    if (message.includes('help') || message.includes('support')) {
      return "💡 **Quick Help & Shortcuts**: \n• Press 'N' + Click: New Appointment\n• Press 'P' + Click: New Patient\n• Use search in any section\n• Filter by date ranges\n• Export reports to PDF\n• Keyboard shortcuts available in settings";
    }
    
    if (message.includes('shortcut') || message.includes('quick')) {
      return "⚡ **Keyboard Shortcuts**: \n• Ctrl/Cmd + N: New Appointment\n• Ctrl/Cmd + P: New Patient\n• Ctrl/Cmd + F: Search\n• Ctrl/Cmd + S: Save\n• Esc: Close current dialog\n• F1: Open help menu";
    }
    
    if (message.includes('feature') || message.includes('what can you do')) {
      return "🚀 **I Can Help With**: \n• Appointment scheduling & management\n• Patient record searches & updates\n• Doctor availability checks\n• Report generation\n• System navigation\n• Quick shortcuts and tips\n• Clinic workflow optimization";
    }
    
    // Navigation
    if (message.includes('where') || message.includes('how to find')) {
      if (message.includes('appointment')) return "📍 **Appointments**: Main menu → 'Appointments' section";
      if (message.includes('patient')) return "📍 **Patients**: Main menu → 'Patients' section";
      if (message.includes('doctor')) return "📍 **Doctors**: Main menu → 'Doctors' section";
      if (message.includes('report')) return "📍 **Reports**: Main menu → 'Reports' section";
      if (message.includes('setting')) return "📍 **Settings**: User menu → 'Settings'";
    }
    
    // Emergency or urgent
    if (message.includes('urgent') || message.includes('emergency') || message.includes('asap')) {
      return "🚨 **Urgent Matters**: \nFor emergency scheduling:\n1. Use 'Quick Schedule' in Appointments\n2. Mark as 'Urgent' priority\n3. System will notify available doctors immediately\n4. Override scheduling conflicts if necessary";
    }
    
    // Thank you
    if (message.includes('thank') || message.includes('thanks')) {
      return "You're welcome! 😊 Let me know if you need anything else. I'm here to help make your clinic management smoother!";
    }
    
    // Default response with guidance
    return "I want to make sure I help you correctly! 🤔 \n\nI specialize in:\n• **Appointments**: scheduling, canceling, rescheduling\n• **Patients**: records, searches, new registrations\n• **Doctors**: schedules, availability, profiles\n• **Reports**: analytics, statistics, exports\n• **System**: navigation, shortcuts, features\n\nCould you tell me more specifically what you need help with?";
  };

  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return;

    // Add user message
    const userMessage = {
      text: inputMessage,
      sender: 'user'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        text: getBotResponse(inputMessage),
        sender: 'bot'
      };
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  // Quick action buttons
  const quickActions = [
    { label: 'Schedule Appointment', prompt: 'How do I schedule a new appointment?' },
    { label: 'Find Patient', prompt: 'How to search for patient records?' },
    { label: 'Doctor Schedule', prompt: 'Check doctor availability and schedules' },
    { label: 'Quick Help', prompt: 'What shortcuts are available?' }
  ];

  const handleQuickAction = (prompt: string) => {
    setInputMessage(prompt);
  };

  return (
    <div style={{ 
      position: 'fixed', 
      bottom: '20px', 
      right: '20px', 
      zIndex: 1000,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Chat Bubble Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            backgroundColor: '#2563eb', // Blue instead of purple
            color: 'white',
            borderRadius: '50%',
            width: '60px',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 25px rgba(37, 99, 235, 0.3)', // Blue shadow
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            position: 'relative'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 12px 30px rgba(37, 99, 235, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(37, 99, 235, 0.3)';
          }}
        >
          <svg style={{ width: '28px', height: '28px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          {/* Pulsing dot */}
          <div style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            width: '12px',
            height: '12px',
            backgroundColor: '#10b981',
            borderRadius: '50%',
            animation: 'pulse 2s infinite'
          }}></div>
        </button>
      )}

      {/* Expanded Chat Window */}
      {isOpen && (
        <div style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
          width: '400px', // Slightly wider for better readability
          height: '550px', // Slightly taller for quick actions
          display: 'flex',
          flexDirection: 'column',
          border: '1px solid #e5e7eb',
          overflow: 'hidden',
          animation: 'slideUp 0.3s ease-out'
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)', // Blue gradient
            color: 'white',
            padding: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <h3 style={{ 
                fontWeight: 700, 
                margin: 0, 
                fontSize: '18px',
                marginBottom: '4px'
              }}>
                ClinicFlow Assistant
              </h3>
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.9)', 
                fontSize: '14px', 
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <span style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#10b981',
                  borderRadius: '50%',
                  display: 'inline-block'
                }}></span>
                Online • Ready to help
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                color: 'white',
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              <svg style={{ width: '18px', height: '18px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Quick Actions */}
          {messages.length <= 2 && (
            <div style={{
              padding: '12px 16px',
              backgroundColor: '#f0f9ff', // Light blue background
              borderBottom: '1px solid #e0f2fe'
            }}>
              <p style={{ 
                fontSize: '12px', 
                color: '#0369a1', 
                fontWeight: '600',
                margin: '0 0 8px 0'
              }}>
                QUICK ACTIONS:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action.prompt)}
                    style={{
                      backgroundColor: 'white',
                      color: '#2563eb',
                      border: '1px solid #bfdbfe',
                      borderRadius: '16px',
                      padding: '6px 12px',
                      fontSize: '11px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      whiteSpace: 'nowrap'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#2563eb';
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'white';
                      e.currentTarget.style.color = '#2563eb';
                    }}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages Container */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px',
            backgroundColor: '#f8fafc',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {messages.map((message, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                <div
                  style={{
                    maxWidth: '85%',
                    borderRadius: message.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                    padding: '12px 16px',
                    background: message.sender === 'user' 
                      ? 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'  // Blue gradient
                      : 'white',
                    color: message.sender === 'user' ? 'white' : '#374151',
                    boxShadow: message.sender === 'user' 
                      ? '0 2px 8px rgba(37, 99, 235, 0.3)'  // Blue shadow
                      : '0 2px 8px rgba(0, 0, 0, 0.08)',
                    border: message.sender === 'user' ? 'none' : '1px solid #f1f5f9',
                    lineHeight: '1.4'
                  }}
                >
                  <p style={{ 
                    margin: 0, 
                    fontSize: '14px',
                    fontWeight: message.sender === 'user' ? '500' : '400',
                    whiteSpace: 'pre-line'
                  }}>
                    {message.text}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div style={{
                  backgroundColor: 'white',
                  borderRadius: '18px 18px 18px 4px',
                  padding: '12px 16px',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                  border: '1px solid #f1f5f9'
                }}>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span style={{ 
                      fontSize: '14px', 
                      color: '#6b7280',
                      marginRight: '8px'
                    }}>Thinking</span>
                    <div style={{
                      width: '6px',
                      height: '6px',
                      backgroundColor: '#3b82f6', // Blue dots
                      borderRadius: '50%',
                      animation: 'bounce 1.4s infinite'
                    }}></div>
                    <div style={{
                      width: '6px',
                      height: '6px',
                      backgroundColor: '#3b82f6',
                      borderRadius: '50%',
                      animation: 'bounce 1.4s infinite',
                      animationDelay: '0.2s'
                    }}></div>
                    <div style={{
                      width: '6px',
                      height: '6px',
                      backgroundColor: '#3b82f6',
                      borderRadius: '50%',
                      animation: 'bounce 1.4s infinite',
                      animationDelay: '0.4s'
                    }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div style={{
            borderTop: '1px solid #e5e7eb',
            padding: '16px',
            backgroundColor: 'white'
          }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message here..."
                style={{
                  flex: 1,
                  border: '1px solid #d1d5db',
                  borderRadius: '20px',
                  padding: '12px 16px',
                  fontSize: '14px',
                  outline: 'none',
                  backgroundColor: 'white', // Changed from grey to white
                  color: '#1f2937', // Dark text color for better visibility
                  transition: 'all 0.2s ease',
                  fontFamily: 'inherit'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2563eb';
                  e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#d1d5db';
                  e.target.style.boxShadow = 'none';
                }}
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || inputMessage.trim() === ''}
                style={{
                  backgroundColor: inputMessage.trim() === '' ? '#9ca3af' : '#2563eb', // Blue
                  color: 'white',
                  borderRadius: '50%',
                  width: '44px',
                  height: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: 'none',
                  cursor: inputMessage.trim() === '' ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: inputMessage.trim() === '' ? 'none' : '0 4px 12px rgba(37, 99, 235, 0.3)' // Blue shadow
                }}
                onMouseEnter={(e) => {
                  if (inputMessage.trim() !== '') {
                    e.currentTarget.style.backgroundColor = '#1d4ed8';
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (inputMessage.trim() !== '') {
                    e.currentTarget.style.backgroundColor = '#2563eb';
                    e.currentTarget.style.transform = 'scale(1)';
                  }
                }}
              >
                <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            <p style={{ 
              fontSize: '11px', 
              color: '#6b7280', 
              textAlign: 'center',
              margin: '8px 0 0 0'
            }}>
              💡 Try: "appointments", "patients", "doctors", "reports", or "shortcuts"
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;