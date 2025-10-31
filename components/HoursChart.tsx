
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { WorkSession } from '../types';

interface HoursChartProps {
  data: WorkSession[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-brand-bg p-3 border border-gray-700 rounded-lg shadow-lg">
        <p className="label font-bold text-brand-text">{`Date: ${label}`}</p>
        <p className="intro text-brand-primary">{`Hours: ${payload[0].value.toFixed(2)}`}</p>
      </div>
    );
  }

  return null;
};

const HoursChart: React.FC<HoursChartProps> = ({ data }) => {
  const chartData = data.map(session => ({
    name: session.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }),
    hours: session.hours,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
        <XAxis dataKey="name" stroke="#a0aec0" />
        <YAxis stroke="#a0aec0" />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(66, 153, 225, 0.1)' }}/>
        <Legend wrapperStyle={{ color: '#a0aec0' }} />
        <Bar dataKey="hours" fill="#4299e1" name="Hours Worked" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default HoursChart;
