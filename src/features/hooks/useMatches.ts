import { useQuery } from '@tanstack/react-query';
import apiFetch from "@/features/apiFetch.ts";
import type {Matches} from "@/features/hooks/useTeam.ts";
import type {CompetitionType} from "@/features/hooks/useCompetitions.ts";

interface MatchesFilter {
	seasons: string,
}

interface MatchesResult {
	count: number;
	first: string;
	last: string;
	played: number;
}

interface Competition {
	id: number;
	name: string;
	code: string;
	type: CompetitionType;
	emblem: string;
}

interface MatchesResponse {
	filters: MatchesFilter;
	resultSet: MatchesResult;
	matches: Matches[];
	competition: Competition;
}

export default function useMatches({id}: {id: number}) {
	return useQuery({
		queryKey: ['matches'],
		queryFn: () => apiFetch<MatchesResponse>(`/competitions/${id}/matches`),
		select: (data) => data,
	});
}