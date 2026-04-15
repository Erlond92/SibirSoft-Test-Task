import Search from "@/widgets/search/search.tsx";
import React from "react";
import Pagination from "@/widgets/pagination/pagination.tsx";
import useCompetitions from "@/features/hooks/useCompetitions.ts";
import LigaList from "@/pages/home/ligaList/ligaList.tsx";
import Header from "@/widgets/header/header.tsx";

export default function HomePage() {
	const { data, isPending, error, isFetching } = useCompetitions();

	if (isFetching) return <div>Обновление...</div>
	if (isPending) return <div>Первичная загрузка...</div>;
	if (error) return <div>Ошибка</div>;
	return <React.Fragment>
		<Header/>
		<Search/>
		<LigaList list={data.competitions}/>
		<Pagination count={Math.ceil(data.count / 16)}/>
	</React.Fragment>
}