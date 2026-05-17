'use client';

import { useState } from 'react';
import { subscribeNewsletter } from '../lib/emailjs';

interface NewsletterFormProps {
  placeholder?: string;
  buttonText?: string;
  className?: string;
}

export default function NewsletterForm({ 
  placeholder = "Enter your email address", 
  buttonText = "Subscribe",
  className = ""
}: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setMessage({ type: 'error', text: 'Please enter your email address' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage({ type: 'error', text: 'Please enter a valid email address' });
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      const result = await subscribeNewsletter(email);
      
      if (result.success) {
        setMessage({ type: 'success', text: result.message });
        setEmail('');
      } else {
        setMessage({ type: 'error', text: result.message });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Something went wrong. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="bg-white rounded-full px-6 py-4 flex items-center gap-3 flex-1">
          <span className="text-gray-400 text-xl">✉</span>
          <input
            type="email"
            placeholder={placeholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="outline-none w-full text-lg bg-transparent"
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className={`rounded-full px-8 py-4 text-lg font-semibold transition-all ${
            isLoading 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
              : 'bg-white text-black hover:opacity-90'
          }`}
        >
          {isLoading ? 'Subscribing...' : buttonText}
        </button>
      </div>
      
      {/* Message Display */}
      {message && (
        <div className={`mt-3 text-sm animate-fade-in ${
          message.type === 'success' 
            ? 'text-green-600' 
            : 'text-red-600'
        }`}>
          {message.text}
        </div>
      )}
    </form>
  );
}
