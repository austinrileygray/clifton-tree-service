import Link from "next/link";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  large?: boolean;
  className?: string;
}

export function Button({ href, children, large, className = "" }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`button-primary ${large ? "large" : ""} ${className}`}
    >
      {children}
    </Link>
  );
}
