import { scheduleReputationUpdate } from '../jobs/updateReputation.ts';

export const calculateReputation = async (userId: string) => {
  await scheduleReputationUpdate(userId);
};
