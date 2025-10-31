
import React from 'react';
import type { WorkSession } from '../types';

interface DailyLogTableProps {
  data: WorkSession[];
}

const DailyLogTable: React.FC<DailyLogTableProps> = ({ data }) => {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'UTC'
    });
  };
  
  const formatDuration = (hoursDecimal: number): string => {
    const totalMinutes = Math.round(hoursDecimal * 60);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}h ${minutes}m`;
  };

  let cumulativeHours = 0;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-700/50">
          <tr>
            <th className="p-4 text-sm font-semibold text-brand-secondary uppercase tracking-wider">Date</th>
            <th className="p-4 text-sm font-semibold text-brand-secondary uppercase tracking-wider">Start Time</th>
            <th className="p-4 text-sm font-semibold text-brand-secondary uppercase tracking-wider">End Time</th>
            <th className="p-4 text-sm font-semibold text-brand-secondary uppercase tracking-wider text-right">Hours Worked</th>
            <th className="p-4 text-sm font-semibold text-brand-secondary uppercase tracking-wider text-right">Cumulative Total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {data.map((session) => {
            cumulativeHours += session.hours;
            return (
              <tr key={session.date.toISOString()} className="hover:bg-brand-surface/50">
                <td className="p-4 whitespace-nowrap">{formatDate(session.date)}</td>
                <td className="p-4 whitespace-nowrap">{formatTime(session.startTime)}</td>
                <td className="p-4 whitespace-nowrap">{formatTime(session.endTime)}</td>
                <td className="p-4 whitespace-nowrap text-right font-medium text-brand-primary">{formatDuration(session.hours)}</td>
                <td className="p-4 whitespace-nowrap text-right">{formatDuration(cumulativeHours)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default DailyLogTable;