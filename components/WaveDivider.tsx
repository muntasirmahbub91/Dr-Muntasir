import React from 'react';

interface WaveDividerProps {
  color?: string;
  flip?: boolean;
  className?: string;
}

const WaveDivider: React.FC<WaveDividerProps> = ({ color = '#F4F6F8', flip = false, className = '' }) => {
  return (
    <div className={`relative w-full h-16 md:h-24 ${className}`}>
      <div
        className="absolute bottom-0 left-0 w-full h-full bg-transparent"
        style={{
          transform: flip ? 'scaleY(-1)' : 'none',
        }}
      >
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill={color}
            fillOpacity="1"
            d="M0,192L80,176C160,160,320,128,480,138.7C640,149,800,203,960,208C1120,213,1280,171,1360,149.3L1440,128L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default WaveDivider;