import styles from './teamsList.module.scss';
import {Link, useSearchParams} from "react-router-dom";
import React from "react";
import {useSelector} from "react-redux";
import type {RootState} from "@/features/redux/store.ts";
import type {Team} from "@/features/hooks/useTeams.ts";

function TeamsItem({item}: {item: Team}) {
	return <Link to={`/teams/${item.id}`} className={styles.TeamsItem}>
		<img src={item.crest} alt="Emblem"/>
		<div className={styles.TeamsItem_text}>
			<h4>{item.name}</h4>
		</div>
	</Link>
}

	export default function TeamsList({list}: {list : Team[]}) {
	const [searchParams] = useSearchParams();
	const page = Number(searchParams.get('page')) || 1;
	const paginatedList = list.slice((page - 1) * 16, page * 16);
	const searchText = useSelector((state: RootState) => state.SearchSlice.searchText);

	return <ul className={styles.TeamsList}>
		{ paginatedList.filter((element) => element.name.toLowerCase().includes(searchText.toLowerCase())).map((element) => {
			return <React.Fragment key={`item-${element.id}`}>
				<TeamsItem item={element}/>
			</React.Fragment>
		}) }
	</ul>
}