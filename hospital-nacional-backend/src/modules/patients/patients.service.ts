import { Injectable } from '@nestjs/common';
import { GetPatientsParams } from 'src/interface/patiens.interface';
import { patients } from 'src/mocks/patients.mock';
import { successResponse } from 'src/utils/response.utils';

@Injectable()
export class PatientsService {
  private patients = patients;
  public getPatients(params: GetPatientsParams) {
    let data = [...this.patients];

    data = this.filterByRoom(data, params.roomId);
    data = this.applyFilters(data, params);
    data = this.applySorting(data, params.sort);

    const total = data.length;

    const paginated = this.paginate(data, params.page, params.limit);

    return successResponse({
      data: paginated,
      total,
      page: params.page,
      totalPages: Math.ceil(total / params.limit),
    });
  }

  private filterByRoom(data: any[], roomId: string) {
    return data.filter((p) => p.room === roomId);
  }

  private applyFilters(data: any[], params: GetPatientsParams) {
    let result = data;

    if (params.search) {
      result = result.filter((p) =>
        p.fullName.toLowerCase().includes(params.search.toLowerCase()),
      );
    }

    if (params.doctor) {
      result = result.filter((p) => p.doctorId === params.doctor);
    }

    if (params.bed) {
      result = result.filter((p) => p.bed === params.bed);
    }

    if (params.status) {
      result = result.filter((p) => p.status === params.status);
    }

    return result;
  }

  private applySorting(data: any[], sort?: string) {
    if (!sort) return data;

    if (sort === 'bed') {
      return [...data].sort((a, b) => a.bed.localeCompare(b.bed));
    }

    if (sort === 'age') {
      return [...data].sort((a, b) => a.age - b.age);
    }

    return data;
  }

  private paginate(data: any[], page: number, limit: number) {
    const start = (page - 1) * limit;
    const end = start + limit;

    return data.slice(start, end);
  }
}
