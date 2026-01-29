import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuraModule } from './modules/aura/aura.module';

@Module({
  imports: [AuraModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
