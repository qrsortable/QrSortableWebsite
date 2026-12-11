import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface AmazonButtonProps {
  href: string;
  prefix: string;
  ariaLabel: string;
  variant?: 'card' | 'detail';
}

export const AmazonButton: React.FC<AmazonButtonProps> = ({
  href,
  prefix,
  ariaLabel,
  variant = 'card',
}) => {
  const isDetail = variant === 'detail';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`group/amz flex items-center justify-center gap-2.5 rounded-2xl border-2 border-[#FF9900]/65 bg-[#FFF9ED] text-gray-900 font-black transition-all shadow-sm hover:bg-[#FF9900] hover:border-[#FF9900] hover:shadow-md active:scale-[0.98] ${
        isDetail ? 'py-5 px-7 text-lg sm:min-w-[230px]' : 'py-3.5 px-5 text-sm'
      }`}
    >
      <span className="whitespace-nowrap">{prefix}</span>
      <span className="inline-flex flex-col items-center leading-none pt-0.5">
        <span
          className={`font-black tracking-tight leading-none text-gray-900 ${
            isDetail ? 'text-xl' : 'text-[16px]'
          }`}
        >
          amazon
        </span>
        <svg
          viewBox="0 0 64 14"
          className={`${isDetail ? 'w-14 h-3' : 'w-11 h-2.5'} -mt-0.5 overflow-visible`}
          aria-hidden="true"
        >
          <path
            d="M4 3.5C18 11.5 40 11.5 56 4"
            fill="none"
            stroke="currentColor"
            className="text-[#FF9900] group-hover/amz:text-gray-900 transition-colors"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M52 1.8L58.5 3.6L55.2 9.5"
            fill="none"
            stroke="currentColor"
            className="text-[#FF9900] group-hover/amz:text-gray-900 transition-colors"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <ArrowUpRight
        size={isDetail ? 18 : 15}
        className="shrink-0 text-gray-700 group-hover/amz:text-gray-900 group-hover/amz:translate-x-0.5 group-hover/amz:-translate-y-0.5 transition-transform"
      />
    </a>
  );
};
