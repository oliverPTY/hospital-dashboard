import { Injectable } from '@nestjs/common';
import { DoctorInterface } from 'src/interface/doctor.inteface';
import { doctors } from 'src/mocks/doctors.mock';
import { successResponse } from 'src/utils/response.utils';

@Injectable()
export class DoctorService {
  public findAll() {
    return successResponse<DoctorInterface[]>(doctors);
  }
}
