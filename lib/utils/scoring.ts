// Scoring Utility Functions

/**
 * Calculate score based on correctness, response time, and time limit
 *
 * @param isCorrect - Whether the answer was correct
 * @param basePoints - Base points for the question (typically 1000)
 * @param responseTime - Time taken to answer in milliseconds
 * @param timeLimit - Time limit for the question in seconds
 * @returns Points earned (0 for wrong answer, basePoints * timeFactor for correct)
 */
export function calculateScore(
  isCorrect: boolean,
  basePoints: number,
  responseTime: number,
  timeLimit: number
): number {
  // Wrong answer = 0 points
  if (!isCorrect) {
    return 0;
  }

  // Convert time limit to milliseconds
  const timeLimitMs = timeLimit * 1000;

  // Calculate time remaining
  const timeRemaining = Math.max(0, timeLimitMs - responseTime);

  // Calculate time factor (minimum 0.5, maximum 1.0)
  // This means fastest answer gets full points, slowest gets half points
  const timeFactor = Math.max(0.5, timeRemaining / timeLimitMs);

  // Calculate final score
  const score = Math.round(basePoints * timeFactor);

  return score;
}

/**
 * Calculate rank based on total score
 *
 * @param participants - Array of participants with their scores
 * @param participantId - ID of the participant to calculate rank for
 * @returns Rank (1-based)
 */
export function calculateRank(
  participants: Array<{ id: string; totalScore: number }>,
  participantId: string
): number {
  // Sort participants by score (descending)
  const sorted = [...participants].sort((a, b) => b.totalScore - a.totalScore);

  // Find participant's rank
  const rank = sorted.findIndex(p => p.id === participantId) + 1;

  return rank || participants.length;
}

/**
 * Generate leaderboard from participants
 *
 * @param participants - Array of participants
 * @returns Sorted leaderboard with ranks
 */
export function generateLeaderboard<T extends { id: string; totalScore: number }>(
  participants: T[]
): Array<T & { rank: number }> {
  // Sort by score (descending), then by creation time (ascending) for ties
  const sorted = [...participants].sort((a, b) => {
    if (b.totalScore !== a.totalScore) {
      return b.totalScore - a.totalScore;
    }
    // For ties, maintain original order (earlier join = higher rank)
    return 0;
  });

  // Assign ranks
  return sorted.map((participant, index) => ({
    ...participant,
    rank: index + 1,
  }));
}

/**
 * Get points for a specific rank in final results
 * Used for bonus points or achievements
 *
 * @param rank - Player's final rank
 * @returns Bonus points (optional)
 */
export function getBonusPoints(rank: number): number {
  switch (rank) {
    case 1:
      return 500; // First place bonus
    case 2:
      return 300; // Second place bonus
    case 3:
      return 100; // Third place bonus
    default:
      return 0;
  }
}
