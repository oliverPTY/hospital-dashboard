import { Injectable } from '@nestjs/common';
import { RoomInterface } from 'src/interface/rooms.interface';
import { rooms } from 'src/mocks/room.mock';
import { successResponse } from 'src/utils/response.utils';

@Injectable()
export class RoomsService {
  public findAll() {
    return successResponse<RoomInterface[]>(rooms);
  }

  public findOne(id: string) {
    return successResponse<RoomInterface>(rooms.find((room) => room.id === id));
  }
}
