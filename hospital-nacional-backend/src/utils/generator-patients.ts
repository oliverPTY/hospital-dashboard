import { PatientInterface } from 'src/interface/patiens.interface';

export function generatePatients(total = 120): PatientInterface[] {
  const result: PatientInterface[] = [];

  const firstNames = [
    'Juan',
    'Pedro',
    'Luis',
    'Ana',
    'María',
    'Sofía',
    'Carlos',
    'Laura',
  ];

  const lastNames = ['Gómez', 'Pérez', 'Rodríguez', 'López', 'Martínez'];

  const rooms = [
    { id: 'uci', beds: ['UCI-1', 'UCI-2', 'UCI-3', 'UCI-4', 'UCI-5'] },
    {
      id: 'general',
      beds: ['GEN-101', 'GEN-102', 'GEN-103', 'GEN-104', 'GEN-105'],
    },
    { id: 'emergency', beds: ['ER-1', 'ER-2', 'ER-3', 'ER-4', 'ER-5'] },
    { id: 'pediatry', beds: ['PED-1', 'PED-2', 'PED-3', 'PED-4', 'PED-5'] },
  ];

  const diagnoses = ['Neumonía', 'Diabetes', 'Fractura', 'Gripe', 'Infección'];
  const statuses = ['critico', 'grave', 'estable'];
  const medicalInstructionsPool = [
    'Administrar antibióticos',
    'Reposo absoluto',
    'Rayos X',
    'Exámenes de sangre',
    'Tomografía',
    'Hidratación intravenosa',
    'Control de signos vitales',
    'Oxigenoterapia',
    'Evaluación cardiológica',
    'Fisioterapia',
    'Control de glucosa',
    'Interconsulta con especialista',
  ];
  function getRandomItems(arr: string[], min = 4, max = 5): string[] {
    const count = Math.floor(Math.random() * (max - min + 1)) + min;
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }

  for (let i = 1; i <= total; i++) {
    const room = rooms[Math.floor(Math.random() * rooms.length)];
    const bed = room.beds[Math.floor(Math.random() * room.beds.length)];
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

    result.push({
      id: `p-${i}`,
      fullName: `${firstName} ${lastName}`,
      age: Math.floor(Math.random() * 80) + 1,
      gender: Math.random() > 0.5 ? 'M' : 'F',
      doctorId: `doc-${Math.floor(Math.random() * 8) + 1}`,
      diagnosis: diagnoses[Math.floor(Math.random() * diagnoses.length)],
      instructions: getRandomItems(medicalInstructionsPool),
      status: statuses[Math.floor(Math.random() * statuses.length)],
      room: room.id,
      bed,
    });
  }

  return result;
}
