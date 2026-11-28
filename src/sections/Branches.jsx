import React from 'react';
import SectionTitle from '../components/SectionTitle';
import BranchCard from '../components/BranchCard';
import { branches } from '../data/branches';
import './Branches.css';

export default function Branches() {
  return (
    <section id="branches" className="section section--sand" aria-labelledby="branches-heading">
      <div className="container">
        <SectionTitle
          eyebrow="Пункты выдачи"
          title="Наши филиалы в Бишкеке"
          subtitle="Выберите удобный пункт выдачи, свяжитесь с филиалом в WhatsApp или откройте маршрут в 2GIS."
        />

        <div className="branches__grid">
          {branches.map((branch) => (
            <BranchCard key={branch.id} branch={branch} />
          ))}
        </div>
      </div>
    </section>
  );
}
