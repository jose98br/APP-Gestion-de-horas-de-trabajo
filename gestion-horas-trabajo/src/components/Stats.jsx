import React from 'react';
import { calculateDuration } from '../utils/utils';

const Stats = ({ shifts, jobs }) => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyShifts = shifts.filter(shift => {
    const shiftDate = new Date(shift.date);
    return shiftDate.getMonth() === currentMonth && shiftDate.getFullYear() === currentYear;
  });

  const totalHoursThisMonth = monthlyShifts.reduce((total, shift) => {
    return total + calculateDuration(shift.startTime, shift.endTime, shift.breakDuration);
  }, 0);

  const totalEarningsThisMonth = monthlyShifts.reduce((total, shift) => {
    const job = jobs.find(j => j.id === parseInt(shift.jobId));
    if (!job) return total;
    const duration = calculateDuration(shift.startTime, shift.endTime, shift.breakDuration);
    return total + (duration * job.rate);
  }, 0);

  return (
    <section>
      <h2>Estadísticas del Mes</h2>
      <div>
        <p>Total de horas trabajadas este mes: {totalHoursThisMonth.toFixed(2)}</p>
        <p>Ganancias totales este mes: ${totalEarningsThisMonth.toFixed(2)}</p>
      </div>
    </section>
  );
};

export default Stats;
