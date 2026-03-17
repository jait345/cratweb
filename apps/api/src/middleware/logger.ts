import morgan from 'morgan';

// Formato de log personalizado para trazabilidad y performance
export const httpLogger = morgan(':method :url :status :res[content-length] - :response-time ms');
