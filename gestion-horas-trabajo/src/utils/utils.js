export const calculateDuration = (startTime, endTime, breakMinutes = 0) => {
  const start = new Date(`1970-01-01T${startTime}`);
  const end = new Date(`1970-01-01T${endTime}`);
  let diff = end - start;
  if (diff < 0) { // Overnight shift
    diff += 24 * 60 * 60 * 1000;
  }
  const breakMilliseconds = breakMinutes * 60 * 1000;
  const netDiff = diff - breakMilliseconds;

  return netDiff / (1000 * 60 * 60); // hours
};
