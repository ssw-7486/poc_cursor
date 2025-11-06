import React from 'react';
import './Card.css';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Card content
   */
  children: React.ReactNode;
  /**
   * Optional title for the card
   */
  title?: string;
  /**
   * Whether the card has a border
   * @default true
   */
  hasBorder?: boolean;
}

/**
 * Card component - Container for grouping related content
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Customizable border and background
 * - Suitable for dashboard widgets and content blocks
 */
export const Card: React.FC<CardProps> = ({
  children,
  title,
  hasBorder = true,
  className = '',
  ...props
}) => {
  const cardClasses = [
    'aurora-card',
    hasBorder && 'aurora-card--bordered',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cardClasses} {...props}>
      {title && <h3 className="aurora-card__title">{title}</h3>}
      <div className="aurora-card__content">{children}</div>
    </div>
  );
};

export default Card;

