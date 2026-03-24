import { GetPatientsDto } from 'src/dto/get-patients.dto';

export interface PatientInterface {
  id: string;
  fullName: string;
  age: number;
  gender: 'M' | 'F';
  doctorId: string;
  diagnosis: string;
  instructions: string[];
  status: string;
  room: string;
  bed: string;
}

export interface GetPatientsParams extends GetPatientsDto {
  roomId: string;
}
