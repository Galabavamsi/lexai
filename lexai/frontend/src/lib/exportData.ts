import fs from 'fs';
import path from 'path';
import { ALL_CASES } from './mockData';

const dataDir = path.join(__dirname, '../../../../mock');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

fs.writeFileSync(
  path.join(dataDir, 'all_cases.json'),
  JSON.stringify(ALL_CASES, null, 2),
  'utf-8'
);

console.log('Successfully exported mock data to mock/all_cases.json');
