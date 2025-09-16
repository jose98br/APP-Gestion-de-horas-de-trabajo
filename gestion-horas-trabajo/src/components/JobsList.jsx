import React from 'react';

const JobsList = ({ jobs }) => {
  return (
    <section>
      <h2>Trabajos Guardados</h2>
      <ul>
        {jobs.map((job) => (
          <li key={job.id}>
            {job.name} - ${job.rate}/hora
          </li>
        ))}
      </ul>
    </section>
  );
};

export default JobsList;
