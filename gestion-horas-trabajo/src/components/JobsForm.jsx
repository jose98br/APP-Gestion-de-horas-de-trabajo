import React, { useState } from 'react';

const JobsForm = ({ addJob }) => {
  const [jobName, setJobName] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!jobName || !hourlyRate) return;
    addJob({ name: jobName, rate: parseFloat(hourlyRate) });
    setJobName('');
    setHourlyRate('');
  };

  return (
    <section>
      <h2>Añadir/Gestionar Trabajos</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="jobName">Nombre del trabajo:</label>
          <input
            type="text"
            id="jobName"
            name="jobName"
            value={jobName}
            onChange={(e) => setJobName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="hourlyRate">Precio por hora:</label>
          <input
            type="number"
            id="hourlyRate"
            name="hourlyRate"
            value={hourlyRate}
            onChange={(e) => setHourlyRate(e.target.value)}
            required
          />
        </div>
        <button type="submit">Añadir Trabajo</button>
      </form>
    </section>
  );
};

export default JobsForm;
