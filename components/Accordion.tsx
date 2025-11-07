import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  onOpen?: () => void;
}

const Accordion: React.FC<AccordionProps> = ({ title, children, onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen && onOpen) {
      onOpen();
    }
  };

  return (
    <div className="border-b border-divider last:border-b-0">
      <button
        onClick={toggleOpen}
        className="w-full flex justify-between items-center text-left py-4 px-5 hover:bg-secondary transition duration-200"
        aria-expanded={isOpen}
      >
        <h3 className="text-xl font-medium text-text-primary">{title}</h3>
        <ChevronDown
          className={`transform transition-transform duration-300 text-primary ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen' : 'max-h-0'
        }`}
      >
        <div className="px-5 pb-5 pt-1 text-text-secondary text-base">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Accordion;