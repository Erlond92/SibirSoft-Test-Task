import styles from './ligaLists.module.scss';
import type {Competition} from "@/features/hooks/useCompetitions.ts";
import {Link, useParams} from "react-router-dom";
import React from "react";
import {useSelector} from "react-redux";
import type {RootState} from "@/features/redux/store.ts";

function LigaItem({item}: {item: Competition}) {
	return <Link to={`/${item.id}`} className={styles.LigaItem}>
		<img src={item.emblem} alt="Emblem"/>
		<div className={styles.LigaItem_text}>
			<h4>{item.name}</h4>
			<h5>{item.area.name}</h5>
		</div>
	</Link>
}

	export default function LigaList({list}: {list : Competition[]}) {
	const { pageNumber } = useParams();
	const page = Number(pageNumber ?? "1");
	const paginatedList = list.slice((page - 1) * 16, page * 16);
	const searchText = useSelector((state: RootState) => state.SearchSlice.searchText);

	return <ul className={styles.LigaList}>
		{ paginatedList.filter((element) => element.name.toLowerCase().includes(searchText.toLowerCase())).map((element) => {
			return <React.Fragment key={`item-${element.id}`}>
				<LigaItem item={element}/>
			</React.Fragment>
		}) }
	</ul>
}