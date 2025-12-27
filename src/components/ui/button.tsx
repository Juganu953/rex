import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "ghost" | "outline";
  size?: "default" | "icon";
};

export const buttonVariants = (variant: string = "default", size: string = "default") => {
  const base = "inline-flex items-center justify-center rounded-md transition-colors focus:outline-none";
  const variants: Record<string, string> = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    ghost: "bg-transparent text-gray-700 hover:bg-gray-100",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50"
  };
  const sizes: Record<string, string> = {
    default: "px-4 py-2 text-sm",
    icon: "p-2"
  };
  return [base, variants[variant], sizes[size]].filter(Boolean).join(" ");
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ variant = "default", size = "default", className, ...props }, ref) {
    const classes = [buttonVariants(variant, size), className].filter(Boolean).join(" ");
    return <button ref={ref} className={classes} {...props} />;
  }
);
