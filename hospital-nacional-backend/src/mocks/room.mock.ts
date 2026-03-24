import { RoomInterface } from 'src/interface/rooms.interface';

export const rooms: RoomInterface[] = [
  {
    id: 'uci',
    name: 'UCI - Unidad de Cuidados Intensivos',
    rooms: ['UCI-1', 'UCI-2', 'UCI-3', 'UCI-4', 'UCI-5'],
  },
  {
    id: 'general',
    name: 'Sala General',
    rooms: ['GEN-101', 'GEN-102', 'GEN-103', 'GEN-104', 'GEN-105'],
  },
  {
    id: 'emergency',
    name: 'Emergencias',
    rooms: ['ER-1', 'ER-2', 'ER-3', 'ER-4', 'ER-5'],
  },
  {
    id: 'pediatry',
    name: 'Pediatría',
    rooms: ['PED-1', 'PED-2', 'PED-3', 'PED-4', 'PED-5'],
  },
];
