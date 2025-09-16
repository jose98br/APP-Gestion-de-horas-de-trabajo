import { useState, useEffect } from 'react';
import './App.css'
import JobsForm from './components/JobsForm';
import JobsList from './components/JobsList';
import ShiftsForm from './components/ShiftsForm';
import ShiftsList from './components/ShiftsList';
import Stats from './components/Stats';

function App() {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem('jobs');
    return savedJobs ? JSON.parse(savedJobs) : [];
  });
  const [shifts, setShifts] = useState(() => {
    const savedShifts = localStorage.getItem('shifts');
    return savedShifts ? JSON.parse(savedShifts) : [];
  });

  useEffect(() => {
    localStorage.setItem('jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('shifts', JSON.stringify(shifts));
  }, [shifts]);

  const addJob = (job) => {
    // For now, just add a unique id
    const newJob = { ...job, id: Date.now() };
    setJobs([...jobs, newJob]);
  };

  const addShift = (shift) => {
    // For now, just add a unique id
    const newShift = { ...shift, id: Date.now() };
    setShifts([...shifts, newShift]);
  };

  return (
    <div className="App">
      <header>
        <h1>Gestión de Horas de Trabajo</h1>
      </header>
      <main>
        <Stats shifts={shifts} jobs={jobs} />
        <JobsForm addJob={addJob} />
        <JobsList jobs={jobs} />
        <ShiftsForm jobs={jobs} addShift={addShift} />
        <ShiftsList shifts={shifts} jobs={jobs} />
      </main>
    </div>
  )
}

export default App
