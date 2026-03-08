import Link from "next/link";
import { ReactNode } from "react";

interface CardProps {
  title: string;
  description?: string;
  href?: string;
  children?: ReactNode;
  className?: string;
}

export function Card({ title, description, href, children, className = "" }: CardProps) {
  const content = (
    <div
      className={`group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow ${className}`}
    >
      <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>
      {description && <p className="mt-1.5 text-sm text-gray-500 line-clamp-2">{description}</p>}
      {children}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    );
  }

  return content;
}
