'use client';

import { useState } from 'react';

type PackageDetailsProps = {
  id: string;
  name: string;
  label: string;
  items: string[];
  defaultOpen?: boolean;
};

/** Package contents: always visible where the cards sit side by side, collapsible when they stack (see .pricing-toggle in globals.css). */
export function PackageDetails({ id, name, label, items, defaultOpen = false }: PackageDetailsProps) {
  const [open, setOpen] = useState(defaultOpen);
  const listId = `pack-${id}-includes`;
  return (
    <>
      <button className="pricing-toggle" type="button" aria-expanded={open} aria-controls={listId} aria-label={`${label}: ${name}`} onClick={() => setOpen(!open)}>
        {label} <span aria-hidden="true">+</span>
      </button>
      <ul id={listId} data-open={open}>{items.map((line) => <li key={line}>{line}</li>)}</ul>
    </>
  );
}
