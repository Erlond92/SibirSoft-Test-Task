import React from "react";
import Search from "@/widgets/search/search.tsx";
import Pagination from "@/widgets/pagination/pagination.tsx";
import useTeams from "@/features/hooks/useTeams.ts";
import TeamsList from "@/pages/teamsPage/teamsList/teamsList.tsx";
import Header from "@/widgets/header/header.tsx";


export default function TeamsPage() {
	const { data, isPending, error, isFetching } = useTeams();

	if (isFetching) return <div>Первичная загрузка...</div>;
	if (isPending) return <div>Загрузка...</div>;
	if (error) return <div>Ошибка</div>;

	return <React.Fragment>
		<Header/>
		<Search/>
		<TeamsList list={data.teams}/>
		<Pagination count={Math.ceil(data.count / 16)}/>
	</React.Fragment>
}