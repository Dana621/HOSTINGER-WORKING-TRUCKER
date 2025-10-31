
import React from 'react';

interface SummaryCardProps {
  title: string;
  value: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value }) => {
  return (
    <div className="bg-brand-surface p-6 rounded-xl shadow-lg flex flex-col justify-center">
      <h3 className="text-md font-medium text-brand-secondary">{title}</h3>
      <p className="text-3xl font-bold text-white mt-2">{value}</p>
    </div>
  );
};

export default SummaryCard;
