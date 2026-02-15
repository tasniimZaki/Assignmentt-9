export * from './succes.response.js'

export * from './succes.response.js';

export const ConflictException = ({ message }) => {
  const error = new Error(message || "Conflict Error");
  error.status = 409;
  return error;
};
