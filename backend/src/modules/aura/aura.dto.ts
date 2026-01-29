import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, IsNumber, Min, Max } from 'class-validator';

export enum EnergyLevel {
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
  FOCUS = 'FOCUS',
  BURNOUT = 'BURNOUT',
}

export class CreateTaskDto {
  @ApiProperty({ example: 'Implement Glassmorphism UI' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Create a stunning UI with CSS variables' })
  @IsString()
  description: string;

  @ApiProperty({ enum: EnergyLevel, example: EnergyLevel.HIGH })
  @IsEnum(EnergyLevel)
  requiredEnergy: EnergyLevel;

  @ApiProperty({ example: 4, description: 'Urgency from 1 to 5' })
  @IsNumber()
  @Min(1)
  @Max(5)
  urgency: number;
}

export class UpdateUserEnergyDto {
  @ApiProperty({ enum: EnergyLevel, example: EnergyLevel.MEDIUM })
  @IsEnum(EnergyLevel)
  currentEnergy: EnergyLevel;
}
