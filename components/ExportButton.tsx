
import React from 'react';
import type { WorkSession } from '../types';

interface ExportButtonProps {
  data: WorkSession[];
}

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);


const ExportButton: React.FC<ExportButtonProps> = ({ data }) => {
  const handleExport = () => {
    const headers = ['Date', 'Start Time', 'End Time', 'Hours Worked', 'Cumulative Total'];
    
    const formatDate = (date: Date) => date.toISOString().split('T')[0];
    const formatTime = (date: Date) => date.toLocaleTimeString('en-US', { hour12: false, timeZone: 'UTC' });

    let cumulativeHours = 0;
    const rows = data.map(session => {
      cumulativeHours += session.hours;
      return [
        formatDate(session.date),
        formatTime(session.startTime),
        formatTime(session.endTime),
        session.hours.toFixed(4),
        cumulativeHours.toFixed(4)
      ];
    });

    let csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'work_hours_report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleExport}
      className="w-full h-full bg-brand-primary text-white font-bold py-2 px-4 rounded-xl shadow-lg hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition-colors duration-200 flex items-center justify-center"
    >
      <DownloadIcon />
      Export to CSV
    </button>
  );
};

export default ExportButton;