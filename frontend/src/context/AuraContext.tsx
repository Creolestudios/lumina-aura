import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { auraApi } from '../api/auraApi';

interface Task {
    id: string;
    title: string;
    description: string;
    requiredEnergy: string;
    urgency: number;
    flowScore: number;
}

interface AuraContextType {
    tasks: Task[];
    energyLevel: string;
    loading: boolean;
    refreshData: () => Promise<void>;
    updateEnergy: (level: string) => Promise<void>;
    addTask: (task: any) => Promise<void>;
}

const AuraContext = createContext<AuraContextType | undefined>(undefined);

export const AuraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [energyLevel, setEnergyLevel] = useState('MEDIUM');
    const [loading, setLoading] = useState(true);

    const refreshData = useCallback(async () => {
        try {
            const [tasksData, energyData] = await Promise.all([
                auraApi.getTasks(),
                auraApi.getEnergy(),
            ]);
            setTasks(tasksData);
            setEnergyLevel(energyData.energy);
        } catch (error) {
            console.error('Failed to fetch aura data:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    const updateEnergy = async (level: string) => {
        try {
            await auraApi.updateEnergy(level);
            setEnergyLevel(level);
            await refreshData();
        } catch (error) {
            console.error('Failed to update energy:', error);
        }
    };

    const addTask = async (task: any) => {
        try {
            await auraApi.createTask(task);
            await refreshData();
        } catch (error) {
            console.error('Failed to add task:', error);
        }
    };

    useEffect(() => {
        refreshData();
    }, [refreshData]);

    return (
        <AuraContext.Provider value={{ tasks, energyLevel, loading, refreshData, updateEnergy, addTask }}>
            {children}
        </AuraContext.Provider>
    );
};

export const useAura = () => {
    const context = useContext(AuraContext);
    if (!context) throw new Error('useAura must be used within AuraProvider');
    return context;
};
