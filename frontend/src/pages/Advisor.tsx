import { useState, useRef, useEffect } from 'react';
import { Send, Bot, Sparkles, User, HelpCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
}

const INITIAL_MESSAGES: Message[] = [
    {
        id: '1',
        role: 'assistant',
        content: "Hi there! I'm Aureus, your personal financial advisor. I've analyzed your recent spending patterns and current budgets. How can I help you today?\n\n*Try asking me:*\n- *How can I reduce my grocery spending?*\n- *Am I on track for my vacation goal?*\n- *What trends do you see in my dining out expenses?*",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
];

const SUGGESTIONS = [
    "How can I cut down on my food expenses?",
    "Am I on track to save $1,000 this month?",
    "Analyze my spending for the last 30 days.",
    "What is the 50/30/20 budget rule?"
];

export default function Advisor() {
    const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSend = (text: string = input) => {
        if (!text.trim()) return;

        const newUserMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, newUserMsg]);
        setInput('');
        setIsLoading(true);

        // Mock response simulation
        setTimeout(() => {
            const newResponse: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: "Based on your transaction history, I noticed you've spent **$450 on Dining Out** this month, which is 15% higher than your average. \n\nTo cut down on food expenses, consider:\n1. Meal prepping on Sundays\n2. Limiting takeout to once a week\n3. Using cashback credit cards for groceries\n\nWould you like me to adjust your budget to set a stricter limit for dining out?",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, newResponse]);
            setIsLoading(false);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-2rem)] w-full max-w-5xl mx-auto pb-6">
            <div className="page-header shrink-0">
                <div>
                    <h1 className="text-3xl font-bold mb-1 flex items-center gap-2">
                        AI Financial Advisor <Sparkles className="text-primary" size={24} />
                    </h1>
                    <p className="text-secondary">Powered by Google Gemini to analyze your specific financial context</p>
                </div>
            </div>

            <div className="glass flex-1 flex flex-col overflow-hidden relative">
                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 ${msg.role === 'user' ? 'bg-primary' : 'bg-gradient-to-br from-accent to-primary'
                                }`}>
                                {msg.role === 'user' ? <User size={16} /> : <Bot size={18} />}
                            </div>

                            <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                <div className="flex items-baseline gap-2 mb-1 px-1">
                                    <span className="text-sm font-medium">{msg.role === 'user' ? 'You' : 'Aureus'}</span>
                                    <span className="text-xs text-muted">{msg.timestamp}</span>
                                </div>
                                <div className={`p-4 rounded-2xl ${msg.role === 'user'
                                        ? 'bg-primary text-white rounded-tr-sm'
                                        : 'bg-[rgba(255,255,255,0.05)] text-[rgba(255,255,255,0.9)] border border-[rgba(255,255,255,0.05)] rounded-tl-sm'
                                    }`}>
                                    {msg.role === 'assistant' ? (
                                        <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-black/50">
                                            <ReactMarkdown>{msg.content}</ReactMarkdown>
                                        </div>
                                    ) : (
                                        <p className="whitespace-pre-wrap">{msg.content}</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex gap-4 max-w-[85%]">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center shrink-0 mt-1">
                                <Bot size={18} />
                            </div>
                            <div className="flex flex-col items-start">
                                <div className="flex items-baseline gap-2 mb-1 px-1">
                                    <span className="text-sm font-medium">Aureus</span>
                                </div>
                                <div className="p-4 rounded-2xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.05)] rounded-tl-sm flex items-center gap-1.5 h-[52px]">
                                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 md:p-6 border-t border-[rgba(255,255,255,0.05)] bg-[rgba(15,18,25,0.5)]">
                    {messages.length === 1 && (
                        <div className="flex gap-2 pb-4 overflow-x-auto no-scrollbar scroll-smooth">
                            {SUGGESTIONS.map((suggestion, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleSend(suggestion)}
                                    className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] transition-colors text-secondary hover:text-white"
                                >
                                    <HelpCircle size={14} />
                                    {suggestion}
                                </button>
                            ))}
                        </div>
                    )}
                    <div className="relative flex items-end gap-2">
                        <textarea
                            className="form-control resize-none py-3 px-4 min-h-[52px] max-h-[150px] rounded-xl pr-12 focus:ring-1 focus:ring-primary focus:border-primary shadow-inner"
                            placeholder="Ask about your spending, budget, or financial goals..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend();
                                }
                            }}
                            rows={1}
                        />
                        <button
                            onClick={() => handleSend()}
                            disabled={!input.trim() || isLoading}
                            className={`absolute right-2 bottom-2 p-2 rounded-lg flex items-center justify-center transition-all ${!input.trim() || isLoading
                                    ? 'text-muted bg-transparent cursor-not-allowed'
                                    : 'text-white bg-primary hover:bg-primary-hover shadow-md hover:-translate-y-0.5'
                                }`}
                        >
                            <Send size={18} />
                        </button>
                    </div>
                    <div className="text-center mt-2">
                        <span className="text-[10px] text-muted">Aureus AI can make mistakes. Consider verifying important financial information.</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
