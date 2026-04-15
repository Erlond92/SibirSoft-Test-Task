import {useQuery} from '@tanstack/react-query';
import apiFetch from "@/features/apiFetch.ts";

export type CompetitionType = 'LEAGUE' | 'CUP' | 'LEAGUE_CUP' | 'PLAYOFFS';
export type TierPlan = 'TIER_ONE' | 'TIER_TWO' | 'TIER_THREE' | 'TIER_FOUR' | 'FREE';

export interface Team {
	id: number;
	name: string;
	shortName: string;
	tla: string;
	crest: string;
	address?: string;
	website?: string;
	founded?: number;
	clubColors?: string;
	venue?: string;
	lastUpdated?: string;
}

export interface Area {
	id: number;
	name: string;
	code: string;
	flag: string | null;
}

export interface Season {
	id: number;
	startDate: string;
	endDate: string;
	currentMatchday: number | null;
	winner: Team | null;
}

export interface Competition {
	id: number;
	area: Area;
	name: string;
	code: string;
	type: CompetitionType;
	emblem: string;
	plan: TierPlan;

	currentSeason?: Season;

	numberOfAvailableSeasons: number;
	lastUpdated: string;
}

export interface CompetitionResponse {
	count: number;
	filters: {
		client: string;
		[key: string]: string | number | boolean | undefined;
	};
	competitions: Competition[];
}

export default function useCompetitions() {
	return useQuery({
		queryKey: ['competitions'],
		queryFn: () => {
			return apiFetch<CompetitionResponse>('/competitions');
		},
		staleTime: 1000 * 60 * 5,
	});
}