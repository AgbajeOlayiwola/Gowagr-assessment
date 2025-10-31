import { PlayerPropsResponse } from './types';

export async function getPlayerProps(size: number = 30): Promise<PlayerPropsResponse> {
  const response = await fetch(
    `https://staging-api.squads.game/bet/public-props?marketType=player_shots_on_target&size=${size}`,
    {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch player props');
  }

  return response.json();
}
