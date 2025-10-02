import { v4 as uuidv4 } from 'uuid';

export const getSessionId = () => {
  let sessionId = localStorage.getItem('syntaxUiSessionId');
  if (!sessionId) {
    sessionId = uuidv4();
    localStorage.setItem('syntaxUiSessionId', sessionId);
  }
  return sessionId;
};