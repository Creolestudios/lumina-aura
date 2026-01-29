import { Injectable, Logger } from '@nestjs/common';
import { CreateTaskDto, EnergyLevel } from './aura.dto';

export interface Task extends CreateTaskDto {
  id: string;
  flowScore: number;
}

@Injectable()
export class AuraService {
  private readonly logger = new Logger(AuraService.name);
  private tasks: Task[] = [];
  private currentEnergy: EnergyLevel = EnergyLevel.MEDIUM;

  private energyWeights: Record<EnergyLevel, number> = {
    [EnergyLevel.BURNOUT]: 1,
    [EnergyLevel.LOW]: 2,
    [EnergyLevel.MEDIUM]: 3,
    [EnergyLevel.HIGH]: 4,
    [EnergyLevel.FOCUS]: 5,
  };

  /**
   * Registers a new task into the Lumina ecosystem.
   * Automatically triggers a flow score recalculation for all active tasks.
   * 
   * @param dto - Structured task data including urgency and energy requirements.
   * @returns The newly created Task with an assigned ID and calculated score.
   */
  createTask(dto: CreateTaskDto): Task {
    const task: Task = {
      ...dto,
      id: Math.random().toString(36).substring(7),
      flowScore: 0,
    };
    this.tasks.push(task);
    this.recalculateFlowScores();
    return task;
  }

  /**
   * Retrieves the prioritized task stream.
   * Tasks are sorted by FlowScore in descending order (highest match first).
   */
  getTasks(): Task[] {
    return this.tasks.sort((a, b) => b.flowScore - a.flowScore);
  }

  /**
   * Updates the global user energy level and synchronizes task scores.
   * This is the primary driver of the dynamic UI updates.
   */
  updateEnergy(level: EnergyLevel) {
    this.currentEnergy = level;
    this.recalculateFlowScores();
    this.logger.log(`User energy synchronized: ${level}`);
    return { energy: this.currentEnergy };
  }

  getCurrentEnergy() {
    return { energy: this.currentEnergy };
  }

  /**
   * Internal scoring engine.
   * Combines urgency coefficients with energy alignment vectors to determine 
   * the optimal cognitive match for the user.
   */
  private recalculateFlowScores() {
    const userWeight = this.energyWeights[this.currentEnergy];
    
    this.tasks = this.tasks.map(task => {
      const taskWeight = this.energyWeights[task.requiredEnergy];
      
      // Foundation score based on task urgency
      let baseScore = task.urgency * 10;
      
      // Calculate delta between user capacity and task demand
      const energyDiff = Math.abs(userWeight - taskWeight);
      
      // Penalty for energy mismatch (cognitive load mismatch)
      baseScore -= energyDiff * 5;
      
      // Precision Match Bonus
      if (energyDiff === 0) baseScore += 15;
      
      // Safety Mechanism: Burnout Protection
      // Deprioritizes non-recuperative tasks when user is in recovery state.
      if (this.currentEnergy === EnergyLevel.BURNOUT && task.requiredEnergy !== EnergyLevel.LOW) {
        baseScore -= 100;
      }

      return { ...task, flowScore: baseScore };
    });
  }
}
