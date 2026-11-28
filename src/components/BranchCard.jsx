import React from 'react';
import Button from './Button';

export default function BranchCard({ branch }) {
  return (
    <article className="branch-card">
      <div>
        <h3 className="branch-card__title">{branch.name}</h3>
        <p className="branch-card__address">{branch.address}</p>
      </div>

      <div className="branch-card__actions">
        <Button
          href={branch.whatsapp}
          variant="primary"
          size="sm"
          external
        >
          Написать в WhatsApp
        </Button>
        <Button
          href={branch.mapUrl}
          variant="secondary"
          size="sm"
          external
        >
          Как добраться
        </Button>
      </div>
    </article>
  );
}
