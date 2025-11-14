// Avatar Utility Functions

/**
 * List of available avatars (1-20)
 */
export const AVATARS = Array.from({ length: 20 }, (_, i) => `avatar-${i + 1}`);

/**
 * Get avatar image path
 *
 * @param avatarId - Avatar ID (e.g., "avatar-1")
 * @returns Path to avatar image
 */
export function getAvatarPath(avatarId: string): string {
  return `/avatars/${avatarId}.svg`;
}

/**
 * Validate avatar ID
 *
 * @param avatarId - Avatar ID to validate
 * @returns True if valid, false otherwise
 */
export function isValidAvatar(avatarId: string): boolean {
  return AVATARS.includes(avatarId);
}

/**
 * Get random avatar ID
 *
 * @returns Random avatar ID
 */
export function getRandomAvatar(): string {
  const randomIndex = Math.floor(Math.random() * AVATARS.length);
  return AVATARS[randomIndex];
}

/**
 * Get avatar colors for styling (based on avatar number)
 *
 * @param avatarId - Avatar ID
 * @returns Color scheme object
 */
export function getAvatarColor(avatarId: string): {
  primary: string;
  secondary: string;
} {
  const avatarNumber = parseInt(avatarId.replace('avatar-', ''), 10);
  const index = (avatarNumber - 1) % 10;

  const colors = [
    { primary: '#FF6B6B', secondary: '#FEE2E2' }, // Red
    { primary: '#4ECDC4', secondary: '#D1FAE5' }, // Teal
    { primary: '#45B7D1', secondary: '#DBEAFE' }, // Blue
    { primary: '#FFA07A', secondary: '#FED7AA' }, // Orange
    { primary: '#98D8C8', secondary: '#D1FAE5' }, // Mint
    { primary: '#F7DC6F', secondary: '#FEF3C7' }, // Yellow
    { primary: '#BB8FCE', secondary: '#E9D5FF' }, // Purple
    { primary: '#85C1E2', secondary: '#DBEAFE' }, // Sky Blue
    { primary: '#F8B4D9', secondary: '#FCE7F3' }, // Pink
    { primary: '#A8E6CF', secondary: '#D1FAE5' }, // Green
  ];

  return colors[index];
}
