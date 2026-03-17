import React from 'react';

export interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'outline';
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export const Button: React.FC<ButtonProps> = ({ 
  label, 
  variant = 'primary', 
  onClick, 
  className = '', 
  style 
}) => {
  const baseStyles = "px-4 py-2 rounded font-medium transition-colors";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-600 text-white hover:bg-gray-700",
    outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      style={style}
    >
      {label}
    </button>
  );
};

export interface HeroProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  style?: React.CSSProperties;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
}

export const Hero: React.FC<HeroProps> = ({ 
  title, 
  subtitle, 
  ctaText, 
  ctaLink, 
  style,
  className = '',
  onClick,
  children 
}) => {
  return (
    <section 
      onClick={onClick}
      className={`${className} py-20 px-10 text-center bg-gray-50 rounded-xl`}
      style={style}
    >
      <h1 className="text-5xl font-bold mb-4 text-gray-900">{title}</h1>
      {subtitle && <p className="text-xl text-gray-600 mb-8">{subtitle}</p>}
      {ctaText && (
        <a 
          href={ctaLink} 
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          {ctaText}
        </a>
      )}
      {children}
    </section>
  );
};

export const Container: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ 
  children, 
  style 
}) => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={style}>
    {children}
  </div>
);
