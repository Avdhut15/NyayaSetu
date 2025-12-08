import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { findBestMatch, getFaqById } from '../utils/faqMatcher';
import { quickSuggestions } from '../utils/faqData';

const ChatbotWindow = ({ isOpen, onClose }) => {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(true);
    const messagesEndRef = useRef(null);

    // Initial welcome message
    const initialMessage = {
        type: 'bot',
        text: 'नमस्ते! Welcome to NyayaSetu Assistant. How can I help you today?',
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };

    // Reset chat when chatbot opens or closes
    useEffect(() => {
        if (isOpen) {
            // Fresh start when opened
            setMessages([initialMessage]);
            setShowSuggestions(true);
        } else {
            // Clear chat when closed
            setMessages([]);
            setMessage('');
            setIsTyping(false);
        }
    }, [isOpen]);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const handleQuickSuggestion = (faqId) => {
        const faq = getFaqById(faqId);
        if (faq) {
            // Add user message
            const userMsg = {
                type: 'user',
                text: faq.question,
                timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, userMsg]);
            setShowSuggestions(false);

            // Show typing indicator
            setIsTyping(true);

            // Simulate bot thinking time
            setTimeout(() => {
                setIsTyping(false);
                const botMsg = {
                    type: 'bot',
                    text: faq.answer,
                    timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
                    faqId: faq.id
                };
                setMessages(prev => [...prev, botMsg]);
            }, 800);
        }
    };

    const handleSendMessage = () => {
        if (message.trim()) {
            const userMessage = message.trim();

            // Add user message
            const newMessage = {
                type: 'user',
                text: userMessage,
                timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, newMessage]);
            setMessage('');
            setShowSuggestions(false);

            // Show typing indicator
            setIsTyping(true);

            // Find matching FAQ
            setTimeout(() => {
                const matchResult = findBestMatch(userMessage);
                setIsTyping(false);

                let botResponse = {
                    type: 'bot',
                    timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
                };

                if (matchResult.matched) {
                    botResponse.text = matchResult.message;
                    botResponse.confidence = matchResult.confidence;
                    botResponse.faqId = matchResult.faq.id;

                    // Add related questions if available
                    if (matchResult.relatedFaqs && matchResult.relatedFaqs.length > 0) {
                        botResponse.relatedQuestions = matchResult.relatedFaqs.slice(0, 2);
                    }
                } else {
                    botResponse.text = matchResult.message;
                    botResponse.suggestions = matchResult.suggestions;
                }

                setMessages(prev => [...prev, botResponse]);
            }, 1000);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-20 z-40 transition-opacity duration-300"
                    onClick={onClose}
                />
            )}

            {/* Chat Window */}
            <div
                className={`fixed bottom-6 right-6 z-50 w-[380px] h-[550px] rounded-2xl shadow-2xl transition-all duration-300 ease-out transform ${isOpen ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95 pointer-events-none'
                    }`}
                style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%)',
                }}
            >
                <div className="flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-800 border border-gray-200 dark:border-slate-700">

                    {/* Header */}
                    <div
                        className="relative px-5 py-4 text-white"
                        style={{
                            background: 'linear-gradient(135deg, #0d47a1 0%, #1e40af 50%, #2563eb 100%)',
                        }}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                    <Sparkles className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-base">NyayaSetu Assistant</h3>
                                    <p className="text-xs text-blue-100">FAQ Helper</p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-8 h-8 rounded-full hover:bg-white/20 transition-colors flex items-center justify-center"
                                aria-label="Close chat"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-blue-50/50 to-white dark:from-slate-800 dark:to-slate-900">
                        {messages.map((msg, index) => (
                            <div key={index}>
                                <div
                                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
                                >
                                    <div
                                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-md ${msg.type === 'user'
                                                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-br-sm'
                                                : 'bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-100 rounded-bl-sm border border-gray-100 dark:border-slate-600'
                                            }`}
                                    >
                                        <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
                                        <p className={`text-xs mt-1 ${msg.type === 'user' ? 'text-blue-100' : 'text-gray-400 dark:text-gray-500'
                                            }`}>
                                            {msg.timestamp}
                                        </p>
                                    </div>
                                </div>

                                {/* Related Questions */}
                                {msg.type === 'bot' && msg.relatedQuestions && msg.relatedQuestions.length > 0 && (
                                    <div className="mt-2 ml-2">
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1.5">Related questions:</p>
                                        <div className="space-y-1">
                                            {msg.relatedQuestions.map((relatedFaq) => (
                                                <button
                                                    key={relatedFaq.id}
                                                    onClick={() => handleQuickSuggestion(relatedFaq.id)}
                                                    className="block w-full text-left text-xs px-3 py-1.5 bg-blue-50 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-slate-700 text-blue-700 dark:text-blue-300 rounded-lg transition-colors border border-blue-200 dark:border-slate-600"
                                                >
                                                    {relatedFaq.question}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Suggestions for non-matches */}
                                {msg.type === 'bot' && msg.suggestions && msg.suggestions.length > 0 && (
                                    <div className="mt-2 ml-2">
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1.5">Did you mean:</p>
                                        <div className="space-y-1">
                                            {msg.suggestions.map((suggestion) => (
                                                <button
                                                    key={suggestion.id}
                                                    onClick={() => handleQuickSuggestion(suggestion.id)}
                                                    className="block w-full text-left text-xs px-3 py-1.5 bg-amber-50 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-slate-700 text-amber-700 dark:text-amber-300 rounded-lg transition-colors border border-amber-200 dark:border-slate-600"
                                                >
                                                    {suggestion.question}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Typing Indicator */}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-white dark:bg-slate-700 rounded-2xl rounded-bl-sm px-4 py-3 shadow-md border border-gray-100 dark:border-slate-600">
                                    <div className="flex space-x-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Quick Suggestions */}
                        {showSuggestions && messages.length === 1 && (
                            <div className="space-y-2 pt-2">
                                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Quick questions:</p>
                                <div className="grid grid-cols-1 gap-2">
                                    {quickSuggestions.map((suggestion) => (
                                        <button
                                            key={suggestion.id}
                                            onClick={() => handleQuickSuggestion(suggestion.faqId)}
                                            className="text-left text-sm px-4 py-2.5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-700 dark:to-slate-600 hover:from-blue-100 hover:to-indigo-100 dark:hover:from-slate-600 dark:hover:to-slate-500 text-blue-700 dark:text-blue-300 rounded-xl transition-all border border-blue-200 dark:border-slate-500 shadow-sm hover:shadow-md"
                                        >
                                            {suggestion.text}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700">
                        <div className="flex items-center space-x-2">
                            <input
                                type="text"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Ask a question..."
                                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 dark:placeholder-gray-500 text-sm transition-all"
                            />
                            <button
                                onClick={handleSendMessage}
                                disabled={!message.trim()}
                                className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-300 disabled:to-gray-400 dark:disabled:from-slate-600 dark:disabled:to-slate-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
                                aria-label="Send message"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ChatbotWindow;

