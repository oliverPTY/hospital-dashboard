import { Controller, Get } from '@nestjs/common';
import { DoctorService } from './doctor.service';

@Controller('doctor')
export class DoctorController {
  constructor(private readonly doctosService: DoctorService) {}

  @Get()
  findAll() {
    return this.doctosService.findAll();
  }
}
