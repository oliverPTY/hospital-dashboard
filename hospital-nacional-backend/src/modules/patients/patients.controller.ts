import { Controller, Get, Param, Query } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { GetPatientsDto } from 'src/dto/get-patients.dto';

@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Get(':roomId')
  getPatients(@Param('roomId') roomId: string, @Query() query: GetPatientsDto) {
    return this.patientsService.getPatients({
      ...query,
      roomId,
    });
  }
}
