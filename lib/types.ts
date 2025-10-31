export interface PlayerProp {
  groupId: string;
  player: {
    id: string;
    name: string;
    imageUrl: string;
    imageUrl128: string;
    position: string;
    team: {
      id: string;
    };
    number: string | null;
  };
  sport: string;
  game: {
    id: string;
    status: string;
    isLive: boolean;
    startDate: string;
    league: string;
    homeTeam: {
      id: string;
      name: string;
      abbreviation: string;
      nickname: string;
    };
    awayTeam: {
      id: string;
      name: string;
      abbreviation: string;
      nickname: string;
    };
  };
  market: {
    id: string;
    name: string;
  };
  parlaySelectionsCount: number;
  props: Array<{
    lines: Array<{
      id: string;
      selectionLine: string;
      isAvailable: boolean;
    }>;
    betPoints: number;
    type: string;
  }>;
}

export interface PlayerPropsResponse {
  props: PlayerProp[];
}
