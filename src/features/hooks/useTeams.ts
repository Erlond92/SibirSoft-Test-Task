import { useQuery } from '@tanstack/react-query';
import apiFetch from "@/features/apiFetch.ts";

export interface Team {
	id: number;
	name: string;
	shortName: string;
	tla: string;
	crest: string;
	address: string;
	website: string;
	founded: number;
	clubColors: string;
	venue: string;
	lastUpdated: string;
}


export default function useTeams() {
	return useQuery({
		queryKey: ['teams'],
		queryFn: () => apiFetch<{ count: number; teams: Team[] }>('/teams'),
		select: (data) => data,
	});
}