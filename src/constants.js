export const DAYS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
export const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export const ACCENT       = "#4F46E5";
export const ACCENT_LIGHT = "#EEF2FF";

export const SEED_HABITS = [
  { id: 1, name: "Morning Run",  category: "Health"      },
  { id: 2, name: "Read 30 min",  category: "Learning"    },
  { id: 3, name: "Meditate",     category: "Mindfulness" },
];

export const dateKey = (d) =>
  `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

export const getWeekDates = () => {
  const today = new Date(), day = today.getDay();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - day + i);
    return d;
  });
};
