import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger" | "success";
  size?: "sm" | "md" | "lg";
}

export default function Button({ 
  children, 
  variant = "primary", 
  size = "md",
  ...props 
}: ButtonProps) {
  const baseStyles = "font-semibold rounded-lg transition-all transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] sm:min-h-[40px]";
  
  const variants = {
    primary: "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg focus:ring-blue-500",
    secondary: "bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-slate-600 focus:ring-slate-500",
    danger: "bg-gradient-to-r from-red-600 to-pink-600 text-white hover:shadow-lg focus:ring-red-500",
    success: "bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:shadow-lg focus:ring-green-500"
  };

  const sizes = {
    sm: "px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm",
    md: "px-3 sm:px-4 py-2 sm:py-2.5 text-sm sm:text-base",
    lg: "px-4 sm:px-6 py-3 sm:py-3.5 text-base sm:text-lg"
  };

  return (
    <button
      {...props}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${props.className || ""}`}
    >
      {children}
    </button>
  );
}
