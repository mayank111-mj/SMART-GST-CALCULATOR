import { sendSuccess } from '../utils/response.js';

export const getHealth = (req, res) => {
  sendSuccess(res, 'Backend running successfully');
};
