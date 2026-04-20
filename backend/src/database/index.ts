// Configuración de base de datos
import { Pool } from 'pg';
import { dbConfig } from '../config';

const pool = new Pool(dbConfig);

export default pool;
