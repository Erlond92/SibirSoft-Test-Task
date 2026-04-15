import { useQuery } from '@tanstack/react-query';
import apiFetch from "@/features/apiFetch.ts";
import type {Team} from "@/features/hooks/useTeams.ts";

interface TeamFilter {
	competitions: string;
	permission: string;
	limit: number;
}

export type Status = "SCHEDULED" | "LIVE" | "IN_PLAY"	| "PAUSED" | "FINISHED" | "POSTPONED" | "SUSPENDED" | "CANCELED";

interface TeamResult {
	count: number;
	competitions: string;
	first: string;
	last: string;
	played: number;
	wins: number;
	draws: number;
	losses: number;
}

interface Referee {
	id: number;
	name: string;
	type: string;
	nationality: string;
}

export interface Matches {
	area: {
		id: number;
		name: string;
		code: string;
		flag: string;
	};
	competition: {
		id: number;
		name: string;
		code: string;
		type: string;
		emblem: string;
	};
	season: {
		id: number;
		startDate: string;
		endDate: string;
		currentMatchday: null | Team;
	};
	id: number;
	utcDate: string;
	status: Status;
	matchday: number;
	stage: string;
	group: null;
	lastUpdate: string;
	homeTeam: {
		id: number;
		name: string;
		shortName: string;
		tla: string;
		crest: string;
	};
	awayTeam: {
		id: number;
		name: string;
		shortName: string;
		tla: string;
		crest: string;
	};
	score: {
		winner: string;
		duration: string;
		fullTime: {
			home: number;
			away: number;
		};
		halfTime?: {
			home: number;
			away: number
		};
	};
	odds: string;
	referees: Referee[];
}

interface TeamResponse {
	filters: TeamFilter;
	resultSet: TeamResult;
	matches: Matches[];
}

export default function useTeam({id}: {id: number}) {
	return useQuery({
		queryKey: ['team'],
		queryFn: () => apiFetch<TeamResponse>(`/teams/${id}/matches`),
		select: (data) => data,
	});
}