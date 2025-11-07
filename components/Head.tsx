
import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface HeadProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

const Head: React.FC<HeadProps> = ({ title, description, children }) => {
  useEffect(() => {
    document.title = title;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

  }, [title, description]);

  return createPortal(children, document.head);
};

export default Head;
