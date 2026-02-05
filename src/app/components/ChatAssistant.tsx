import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { useState } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Olá! 👋 Sou a Amina, sua assistente virtual. Como posso ajudar você hoje?',
      sender: 'assistant',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const quickReplies = [
    'Produtos para pele seca',
    'Como rastrear pedido',
    'Formas de pagamento',
    'Tempo de entrega'
  ];

  const getAssistantResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes('pele seca') || msg.includes('hidratante')) {
      return 'Para pele seca, recomendo o nosso Creme Facial Karité & Moringa e o Iluminador Natural de Baobá. Ambos são ricos em hidratação e perfeitos para o clima Moçambicano! 🌿';
    }
    
    if (msg.includes('rastrear') || msg.includes('pedido') || msg.includes('entrega')) {
      return 'Você pode rastrear seu pedido na área "Minha Conta" > "Meus Pedidos". A entrega leva de 2-3 dias úteis para Maputo e Matola. 📦';
    }
    
    if (msg.includes('pagamento') || msg.includes('pagar')) {
      return 'Aceitamos M-Pesa, e-Mola e pagamento na entrega. Todos os métodos são 100% seguros! 💳';
    }
    
    if (msg.includes('manchas') || msg.includes('clarear')) {
      return 'O Iluminador Natural de Baobá é excelente para reduzir manchas! Clientes reportam resultados visíveis em 3 semanas. ✨';
    }
    
    if (msg.includes('cabelo') || msg.includes('capilar')) {
      return 'Para cabelos crespos e cacheados, o Óleo Capilar de Marula é perfeito! Nutre, fortalece e reduz o frizz. 💁‍♀️';
    }
    
    if (msg.includes('natural') || msg.includes('ingredientes')) {
      return 'Todos os nossos produtos são 100% naturais com ingredientes Africanos como baobá, karité, moringa e marula. Sem químicos agressivos! 🌱';
    }

    if (msg.includes('promoção') || msg.includes('desconto') || msg.includes('oferta')) {
      return 'Temos 20% OFF em produtos selecionados! Os destaques incluem o Iluminador de Baobá e o Óleo Capilar de Marula. Aproveite! 🎉';
    }
    
    return 'Obrigada pela sua mensagem! Nossa equipe terá prazer em ajudar. Você também pode explorar nossos produtos ou contactar-nos pelo WhatsApp: +258 84 000 0000. 😊';
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate assistant response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getAssistantResponse(inputValue),
        sender: 'assistant',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    }, 1000);
  };

  const handleQuickReply = (reply: string) => {
    setInputValue(reply);
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full flex items-center justify-center">
            <Sparkles className="w-3 h-3 text-white" />
          </span>
          
          {/* Pulse animation */}
          <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20"></span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-3rem)] flex flex-col shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-primary to-accent">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div className="text-white">
                <h3 className="font-bold">Amina - Assistente</h3>
                <p className="text-xs opacity-90">Online agora</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 rounded-full p-2 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-sm'
                      : 'bg-muted text-foreground rounded-bl-sm'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString('pt-PT', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            ))}

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <div className="space-y-2 pt-2">
                <p className="text-xs text-muted-foreground text-center">
                  Perguntas frequentes:
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickReply(reply)}
                      className="text-xs px-3 py-2 rounded-full bg-secondary hover:bg-secondary/80 transition"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border bg-card">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escreva sua mensagem..."
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                size="icon"
                className="bg-primary hover:bg-primary/90"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              Estamos aqui para ajudar! 💚
            </p>
          </div>
        </Card>
      )}
    </>
  );
}
