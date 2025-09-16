import React, { useState } from 'react';

const ShiftsForm = ({ jobs, addShift }) => {
  const [selectedJob, setSelectedJob] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [isUnpaidBreak, setIsUnpaidBreak] = useState(false);
  const [breakDuration, setBreakDuration] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedJob || !date || !startTime || !endTime) return;
    addShift({
      jobId: selectedJob,
      date,
      startTime,
      endTime,
      breakDuration: isUnpaidBreak ? breakDuration : 0,
    });
    // Reset form
    setSelectedJob('');
    setDate('');
    setStartTime('');
    setEndTime('');
    setIsUnpaidBreak(false);
    setBreakDuration(0);
  };

  return (
    <section>
      <h2>Registrar Jornada de Trabajo</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="job">Trabajo:</label>
          <select
            id="job"
            value={selectedJob}
            onChange={(e) => setSelectedJob(e.target.value)}
            required
          >
            <option value="" disabled>Selecciona un trabajo</option>
            {jobs.map((job) => (
              <option key={job.id} value={job.id}>
                {job.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="date">Fecha:</label>
          <input type="date" id="date" name="date" value={date} onChange={e => setDate(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="startTime">Hora de inicio:</label>
          <input type="time" id="startTime" name="startTime" value={startTime} onChange={e => setStartTime(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="endTime">Hora de fin:</label>
          <input type="time" id="endTime" name="endTime" value={endTime} onChange={e => setEndTime(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="unpaidBreak">Descanso no pagado:</label>
          <input type="checkbox" id="unpaidBreak" name="unpaidBreak" checked={isUnpaidBreak} onChange={e => setIsUnpaidBreak(e.target.checked)} />
        </div>
        {isUnpaidBreak && (
          <div>
            <label htmlFor="breakDuration">Minutos de descanso:</label>
            <input type="number" id="breakDuration" name="breakDuration" value={breakDuration} onChange={e => setBreakDuration(parseInt(e.target.value, 10))} />
          </div>
        )}
        <button type="submit">Registrar Jornada</button>
      </form>
    </section>
  );
};

export default ShiftsForm;
