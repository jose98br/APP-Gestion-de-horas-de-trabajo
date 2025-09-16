import React from 'react';
import { calculateDuration } from '../utils/utils';

const ShiftsList = ({ shifts, jobs }) => {

  return (
    <section>
      <h2>Jornadas Registradas</h2>
      <table>
        <thead>
          <tr>
            <th>Trabajo</th>
            <th>Fecha</th>
            <th>Inicio</th>
            <th>Fin</th>
            <th>Descanso (min)</th>
            <th>Horas Netas</th>
            <th>Ganancia</th>
          </tr>
        </thead>
        <tbody>
          {shifts.map((shift) => {
            const job = jobs.find((j) => j.id === parseInt(shift.jobId));
            if (!job) return null;

            const duration = calculateDuration(shift.startTime, shift.endTime, shift.breakDuration);
            const earnings = duration * job.rate;

            return (
              <tr key={shift.id}>
                <td>{job.name}</td>
                <td>{shift.date}</td>
                <td>{shift.startTime}</td>
                <td>{shift.endTime}</td>
                <td>{shift.breakDuration || 0}</td>
                <td>{duration.toFixed(2)}</td>
                <td>${earnings.toFixed(2)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
};

export default ShiftsList;
