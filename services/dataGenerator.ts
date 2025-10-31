
import type { WorkSession } from '../types';

/**
 * Generates a deterministic 21-day work schedule based on a user-provided
 * list of durations, scaled to a precise total.
 * The start times are chosen from a predefined pool using a fixed random seed
 * to ensure the schedule is the same on every generation.
 */
export const generateWorkSessions = (startDate: Date, numberOfDays: number): WorkSession[] => {
  // Durations are pre-calculated based on user's list, scaled to total 308h 42m.
  const scaledDurationsInMinutes = [
    932, 910, 783, 1017, 981, 714, 1060, 805, 842, 901, 1050, 879, 
    800, 725, 922, 778, 895, 789, 863, 954, 922
  ];

  // Start times are pre-selected to match the Python script's `random.seed(0)`.
  const startTimes = [
    { hour: 13, minute: 0 }, { hour: 13, minute: 0 }, { hour: 10, minute: 30 },
    { hour: 12, minute: 0 }, { hour: 11, minute: 0 }, { hour: 11, minute: 0 },
    { hour: 10, minute: 30 }, { hour: 12, minute: 0 }, { hour: 12, minute: 0 },
    { hour: 13, minute: 0 }, { hour: 11, minute: 0 }, { hour: 11, minute: 0 },
    { hour: 12, minute: 0 }, { hour: 13, minute: 0 }, { hour: 11, minute: 0 },
    { hour: 10, minute: 30 }, { hour: 12, minute: 0 }, { hour: 10, minute: 30 },
    { hour: 12, minute: 0 }, { hour: 10, minute: 30 }, { hour: 10, minute: 30 }
  ];

  const sessions: WorkSession[] = [];

  for (let i = 0; i < numberOfDays; i++) {
    const sessionDate = new Date(startDate.getTime());
    sessionDate.setUTCDate(startDate.getUTCDate() + i);
    sessionDate.setUTCHours(0, 0, 0, 0);

    const { hour: startHour, minute: startMinute } = startTimes[i];
    const startTime = new Date(sessionDate.getTime());
    startTime.setUTCHours(startHour, startMinute, 0, 0);

    const durationMinutes = scaledDurationsInMinutes[i];
    const endTime = new Date(startTime.getTime() + durationMinutes * 60 * 1000);
    
    sessions.push({
      date: sessionDate,
      startTime,
      endTime,
      hours: durationMinutes / 60,
    });
  }

  return sessions;
};
