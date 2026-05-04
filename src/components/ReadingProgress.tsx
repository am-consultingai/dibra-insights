import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export function ReadingProgress() {
  const [completion, setCompletion] = useState(0);
  const { i18n } = useTranslation();

  useEffect(() => {
    const updateScrollCompletion = () => {
      const currentProgress = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight) {
        setCompletion(
          Number((currentProgress / scrollHeight).toFixed(2)) * 100
        );
      }
    };

    window.addEventListener('scroll', updateScrollCompletion);
    return () => window.removeEventListener('scroll', updateScrollCompletion);
  }, []);

  return (
    <div 
      className="reading-progress" 
      style={{ 
        width: `${completion}%`,
        left: i18n.language === 'en' ? 0 : 'auto',
        right: i18n.language === 'he' ? 0 : 'auto'
      }} 
    />
  );
}
