import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RoomsModule } from './modules/rooms/rooms.module';
import { PatientsModule } from './modules/patients/patients.module';
import { AuthModule } from './modules/auth/auth.module';
import { DoctorModule } from './modules/doctor/doctor.module';

@Module({
  imports: [RoomsModule, PatientsModule, AuthModule, DoctorModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
