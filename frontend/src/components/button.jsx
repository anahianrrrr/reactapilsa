import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({ 
  children, 
  to,                 // Si existe, renderiza un Link
  variant = 'primary', // primary | secondary | outline
  className = '', 
  isLoading = false, 
  disabled = false, 
  ...props 
}) => {

  // 1. Definimos los estilos base (layout, fuentes, transición)
  const baseStyles = "px-8 py-3 font-bold rounded-lg transition shadow-md flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed";

  // 2. Definimos las variantes de color (basado en tu diseño actual)
  const variants = {
    primary: "bg-lime-400 hover:bg-lime-500 text-black",
    secondary: "bg-white border-2 border-slate-200 hover:border-indigo-500 text-indigo-700",
    outline: "bg-transparent border-2 border-lime-400 text-lime-600 hover:bg-lime-50"
  };

  // Combinamos todas las clases
  const finalClass = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;
  
  // Contenido interno (maneja el spinner de carga)
  const content = isLoading ? (
    <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
  ) : children;

  // 3. Lógica Polimórfica: ¿Es un Link o un Botón?
  if (to && !disabled) {
    return (
      <Link to={to} className={finalClass} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button className={finalClass} disabled={disabled || isLoading} {...props}>
      {content}
    </button>
  );
};

export default Button;