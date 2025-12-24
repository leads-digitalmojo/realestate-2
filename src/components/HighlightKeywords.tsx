import { ReactNode } from 'react';

interface HighlightKeywordsProps {
  text: string;
  keywords: string[];
  className?: string;
}

export const HighlightKeywords = ({ text, keywords, className = '' }: HighlightKeywordsProps) => {
  if (!keywords.length) return <span className={className}>{text}</span>;

  // Create a regex pattern that matches any of the keywords (case-insensitive)
  const pattern = new RegExp(`\\b(${keywords.join('|')})\\b`, 'gi');
  
  // Split the text by the pattern and keep the matched parts
  const parts = text.split(pattern);
  
  return (
    <span className={className}>
      {parts.map((part, index) => {
        // Check if this part is one of the keywords
        const isKeyword = keywords.some(keyword => 
          keyword.toLowerCase() === part.toLowerCase()
        );
        
        return isKeyword ? (
          <span key={index} className="text-yellow-400 dark:text-yellow-400 font-semibold">
            {part}
          </span>
        ) : (
          part
        );
      })}
    </span>
  );
};
