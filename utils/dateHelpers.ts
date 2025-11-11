export const getToday = () => {
  const now = new Date();
  return now.toISOString().split('T')[0];
};

export const getWeekStart = () => {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const weekStart = new Date(now.setDate(diff));
  return weekStart.toISOString().split('T')[0];
};

export const getDaysAgo = (date: string): number => {
  const today = new Date();
  const pastDate = new Date(date);
  const diffTime = today.getTime() - pastDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const formatTimeAgo = (timestamp: number): string => {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);

  if (seconds < 60) return 'now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

export const calculateStreak = (dates: string[]): number => {
  if (dates.length === 0) return 0;

  const sortedDates = dates.sort().reverse();
  let streak = 1;
  let currentDate = new Date(sortedDates[0]);

  for (let i = 1; i < sortedDates.length; i++) {
    const prevDate = new Date(sortedDates[i]);
    const diff = Math.floor(
      (currentDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diff === 1) {
      streak++;
      currentDate = prevDate;
    } else {
      break;
    }
  }

  const today = new Date();
  const lastDate = new Date(sortedDates[0]);
  const daysDiff = Math.floor(
    (today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysDiff > 1) {
    return 0;
  }

  return streak;
};

export const getOptimalFocusHour = (sessions: any[]): string => {
  const hourMap: { [key: number]: number } = {};

  sessions.forEach(session => {
    const hour = new Date(session.date).getHours();
    hourMap[hour] = (hourMap[hour] || 0) + 1;
  });

  let maxHour = 0;
  let maxCount = 0;

  Object.entries(hourMap).forEach(([hour, count]) => {
    if (count > maxCount) {
      maxCount = count;
      maxHour = parseInt(hour);
    }
  });

  return `${String(maxHour).padStart(2, '0')}:00`;
};
