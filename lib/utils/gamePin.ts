// Game PIN Generation Utility

import { GameSession } from '../db/models';

/**
 * Generate a random 6-digit game PIN
 *
 * @returns 6-digit string
 */
export function generateGamePin(): string {
  // Generate random 6-digit number
  const pin = Math.floor(100000 + Math.random() * 900000).toString();
  return pin;
}

/**
 * Generate a unique game PIN that doesn't exist in database
 *
 * @param maxAttempts - Maximum attempts to generate unique PIN (default: 10)
 * @returns Unique 6-digit game PIN
 * @throws Error if unable to generate unique PIN after maxAttempts
 */
export async function generateUniqueGamePin(maxAttempts: number = 10): Promise<string> {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const pin = generateGamePin();

    // Check if PIN already exists
    const existingGame = await GameSession.findOne({
      where: { gamePin: pin },
    });

    if (!existingGame) {
      return pin;
    }
  }

  throw new Error('Unable to generate unique game PIN. Please try again.');
}

/**
 * Validate game PIN format
 *
 * @param pin - PIN to validate
 * @returns True if valid, false otherwise
 */
export function isValidGamePin(pin: string): boolean {
  // Must be exactly 6 digits
  return /^\d{6}$/.test(pin);
}

/**
 * Format game PIN for display (e.g., "123 456")
 *
 * @param pin - PIN to format
 * @returns Formatted PIN with space in the middle
 */
export function formatGamePin(pin: string): string {
  if (!isValidGamePin(pin)) {
    return pin;
  }

  return `${pin.slice(0, 3)} ${pin.slice(3)}`;
}

/**
 * Clean game PIN input (remove spaces, non-digits)
 *
 * @param input - User input
 * @returns Cleaned PIN string
 */
export function cleanGamePinInput(input: string): string {
  return input.replace(/\D/g, '');
}
