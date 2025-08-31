export const createSlots = (slotStart, slotEnd) => {
  /*  const slots = [];
  const num = 0;
  for (let i = 0; i <= 10; i++) {
    const slot = { time: `${slotStart + i}:00 - ${slotStart + i}:30` };
    slots.push(slot);
  }
  return slots; */
  const slots = [];

  for (let i = 0; i <= 10; i++) {
    slots.push({ time: `${slotStart + i}:00 - ${slotEnd + i}:00` });
  }
  return slots;
};
