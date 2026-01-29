import { Controller, Get, Post, Body, Patch } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuraService } from './aura.service';
import { CreateTaskDto, UpdateUserEnergyDto } from './aura.dto';

@ApiTags('aura')
@Controller('aura')
export class AuraController {
  constructor(private readonly auraService: AuraService) {}

  @Post('tasks')
  @ApiOperation({ summary: 'Create a new task with energy requirements' })
  createTask(@Body() dto: CreateTaskDto) {
    return this.auraService.createTask(dto);
  }

  @Get('tasks')
  @ApiOperation({ summary: 'Get all tasks sorted by Flow Score' })
  getTasks() {
    return this.auraService.getTasks();
  }

  @Get('energy')
  @ApiOperation({ summary: 'Get current user energy' })
  getEnergy() {
    return this.auraService.getCurrentEnergy();
  }

  @Patch('energy')
  @ApiOperation({ summary: 'Update current user energy level' })
  updateEnergy(@Body() dto: UpdateUserEnergyDto) {
    return this.auraService.updateEnergy(dto.currentEnergy);
  }
}
