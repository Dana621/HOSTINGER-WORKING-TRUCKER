
import React, { useState, useEffect, useMemo } from 'react';
import { generateWorkSessions } from './services/dataGenerator';
import type { WorkSession } from './types';
import Header from './components/Header';
import SummaryCard from './components/SummaryCard';
import HoursChart from './components/HoursChart';
import DailyLogTable from './components/DailyLogTable';
import ExportButton from './components/ExportButton';

const App: React.FC = () => {
  const [workSessions, setWorkSessions] = useState<WorkSession[]>([]);

  useEffect(() => {
    const startDate = new Date('2025-10-11T00:00:00Z');
    const numberOfDays = 21;
    // The user requested a schedule based on a list of durations totaling 308 hours and 42 minutes.
    // FIX: The generateWorkSessions function expects 2 arguments, but was called with 3.
    // The third argument was unused, so it has been removed along with the `totalHoursGoal` variable.
    setWorkSessions(generateWorkSessions(startDate, numberOfDays));
  }, []);

  const totalHours = useMemo(() => {
    return workSessions.reduce((acc, session) => acc + session.hours, 0);
  }, [workSessions]);

  const averageHours = useMemo(() => {
    if (workSessions.length === 0) return 0;
    return totalHours / workSessions.length;
  }, [totalHours, workSessions.length]);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="mt-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SummaryCard title="Total Hours Worked" value={totalHours.toFixed(2)} />
            <SummaryCard title="Total Days Logged" value={workSessions.length.toString()} />
            <SummaryCard title="Average Daily Hours" value={averageHours.toFixed(2)} />
            <div className="flex items-center justify-center lg:justify-end">
              <ExportButton data={workSessions} />
            </div>
          </div>
          
          <div className="bg-brand-surface rounded-xl shadow-lg p-4 sm:p-6">
            <h2 className="text-xl font-bold mb-4 text-brand-text">Daily Work Hours</h2>
            <div className="h-96">
              <HoursChart data={workSessions} />
            </div>
          </div>

          <div className="bg-brand-surface rounded-xl shadow-lg">
             <DailyLogTable data={workSessions} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
