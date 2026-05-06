import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import { useCRM } from '../store/CRMContext';

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string, isUser: boolean }[]>([
    { text: "¡Hola! Soy tu Agente CRM. ¿En qué puedo ayudarte?", isUser: false }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { pipelineTotal, opportunities, totalRevenue } = useCRM();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { text: userMessage, isUser: true }]);
    setInput('');
    setIsLoading(true);

    try {
      const payload = {
        message: userMessage,
        context: {
          pipelineTotal,
          totalRevenue,
          activeOpportunitiesCount: opportunities.filter(o => o.etapa !== 'Ganada' && o.etapa !== 'Perdida').length,
          totalOpportunitiesCount: opportunities.length
        }
      };

      const response = await fetch('https://n8n-1-11q3.onrender.com/webhook/a2707c8b-b683-455e-babc-03ac4372cc6c', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('Network response was not ok');

      // Intentar parsear como JSON primero, si falla leer como texto plano
      const rawText = await response.text();
      let replyText = '';

      try {
        const data = JSON.parse(rawText);
        replyText = data.output || data.reply || data.text || data.message || JSON.stringify(data);
      } catch {
        // n8n respondió con texto plano (cuando Respond With = Text)
        replyText = rawText;
      }

      setMessages(prev => [...prev, {
        text: replyText || "Sin respuesta del asistente.",
        isUser: false
      }]);

    } catch (error) {
      console.error('Error calling webhook:', error);
      setMessages(prev => [...prev, {
        text: "Hubo un error al conectar con el asistente. Por favor, intenta de nuevo.",
        isUser: false
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chatbot-container">
      {!isOpen && (
        <button className="chatbot-toggle" onClick={() => setIsOpen(true)}>
          <MessageSquare size={24} />
        </button>
      )}

      {isOpen && (
        <div className="chatbot-window">
          <div className="chat-header">
            <span>Asistente IA</span>
            <X size={20} style={{ cursor: 'pointer' }} onClick={() => setIsOpen(false)} />
          </div>

          <div className="chat-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.isUser ? 'user' : 'bot'}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className="message bot">Escribiendo...</div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Pregunta algo..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} disabled={isLoading}>
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
