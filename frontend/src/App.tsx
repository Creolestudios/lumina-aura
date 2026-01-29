import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAura } from './context/AuraContext';
import {
  Zap,
  BatteryLow,
  BatteryMedium,
  BatteryFull,
  Flame,
  Plus,
  Clock,
  AlertCircle
} from 'lucide-react';
import './App.css';

const EnergyIcon = ({ level, size = 20 }: { level: string; size?: number }) => {
  switch (level) {
    case 'BURNOUT': return <BatteryLow size={size} color="var(--accent-danger)" />;
    case 'LOW': return <BatteryMedium size={size} color="var(--accent-warning)" />;
    case 'MEDIUM': return <BatteryFull size={size} color="var(--accent-secondary)" />;
    case 'HIGH': return <Zap size={size} color="var(--accent-primary)" />;
    case 'FOCUS': return <Flame size={size} color="#ff4d4d" />;
    default: return null;
  }
};

const App: React.FC = () => {
  const { tasks, energyLevel, updateEnergy, addTask, loading } = useAura();
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', requiredEnergy: 'MEDIUM', urgency: 3 });

  const energies = ['BURNOUT', 'LOW', 'MEDIUM', 'HIGH', 'FOCUS'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTask(newTask);
    setShowAdd(false);
    setNewTask({ title: '', description: '', requiredEnergy: 'MEDIUM', urgency: 3 });
  };

  return (
    <div className="container">
      <header className="header glass">
        <h1 className="text-gradient">Lumina Aura</h1>
        <div className="energy-status">
          <span className="label">Current Pulse:</span>
          <div className="status-badge glass-heavy">
            <EnergyIcon level={energyLevel} size={18} />
            <span className="status-text">{energyLevel}</span>
          </div>
        </div>
      </header>

      <main className="content">
        <section className="energy-selector glass">
          <h3>How do you feel right now?</h3>
          <div className="energy-buttons">
            {energies.map((e) => (
              <button
                key={e}
                className={`energy-btn ${energyLevel === e ? 'active' : ''}`}
                onClick={() => updateEnergy(e)}
              >
                <EnergyIcon level={e} size={24} />
                <span>{e}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="task-section">
          <div className="section-header">
            <h2>Your Flow Stream</h2>
            <button className="btn-primary" onClick={() => setShowAdd(!showAdd)}>
              <Plus size={20} /> New Task
            </button>
          </div>

          <AnimatePresence>
            {showAdd && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="add-form glass-heavy"
              >
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Task Title</label>
                    <input
                      required
                      value={newTask.title}
                      onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                      placeholder="What's the mission?"
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Required Energy</label>
                      <select
                        value={newTask.requiredEnergy}
                        onChange={e => setNewTask({ ...newTask, requiredEnergy: e.target.value })}
                      >
                        {energies.map(e => <option key={e} value={e}>{e}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Urgency (1-5)</label>
                      <input
                        type="number" min="1" max="5"
                        value={newTask.urgency}
                        onChange={e => setNewTask({ ...newTask, urgency: parseInt(e.target.value) })}
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary">Ignite Task</button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="task-grid">
            {loading ? (
              <p>Calibrating your aura...</p>
            ) : tasks.length === 0 ? (
              <div className="empty-state glass">
                <AlertCircle size={48} color="var(--text-dim)" />
                <p>No tasks in orbit. Start by adding one!</p>
              </div>
            ) : (
              <AnimatePresence>
                {tasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`task-card glass ${task.flowScore < 0 ? 'dimmed' : ''}`}
                  >
                    <div className="task-score-indicator" style={{ height: `${Math.max(0, task.flowScore)}%` }}></div>
                    <div className="task-header">
                      <span className="task-energy-badge">
                        <EnergyIcon level={task.requiredEnergy} size={14} />
                        {task.requiredEnergy}
                      </span>
                      <span className="task-urgency">
                        <Clock size={14} /> {task.urgency}
                      </span>
                    </div>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <div className="task-footer">
                      <div className="flow-meter">
                        <div className="meter-label">Flow Match</div>
                        <div className="meter-track">
                          <motion.div
                            className="meter-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(100, Math.max(0, task.flowScore))}%` }}
                            style={{
                              background: task.flowScore > 70 ? 'var(--accent-success)' :
                                task.flowScore > 30 ? 'var(--accent-primary)' : 'var(--accent-warning)'
                            }}
                          ></motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
