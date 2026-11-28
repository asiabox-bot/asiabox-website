import React from 'react';

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  headingTag = 'h2'
}) {
  const Heading = headingTag;
  const alignClass = align === 'center' ? 'section-title--center' : '';

  return (
    <div className={`section-title ${alignClass}`}>
      {eyebrow && <span className="section-title__eyebrow">{eyebrow}</span>}
      <Heading className="section-title__heading">{title}</Heading>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </div>
  );
}
