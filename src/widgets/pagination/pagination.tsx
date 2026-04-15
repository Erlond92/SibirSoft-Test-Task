import Icons from "@/shared/icons/icons.ts";
import styles from "./pagination.module.scss";
import {Link, useLocation, useSearchParams} from "react-router-dom";
import React from "react";

interface Props {
	count: number
}

export default function Pagination(props: Props) {
	const range: number[] = Array.from({length: props.count}, (_v, k) => 1+k);
	const location = useLocation();
	const [searchParams] = useSearchParams();
	const pathname = location.pathname;
	const page = Number(searchParams.get('page')) || 1;

	return <ul className={styles.Pagination}>
		{page != 1 ? <Link to={`${pathname}?page=${page-1}`} className={styles.Pagination__Item}><Icons.ArrowIcon/></Link> : <React.Fragment/>}
		{ props.count - page > 5 ? range.slice(page - 1,page + 5).map((element) => {
			return <Link to={`${pathname}?page=${element}`} key={`page-${element}`} className={`${styles.Pagination__Item} ${page == element ? styles.Pagination__Item_active : ''}`}>
				{element}
			</Link>
		}) : range.slice(props.count > 6 ? props.count - 6 : 0).map((element) => {
			return <Link to={`${pathname}?page=${element}`} key={`page-${element}`} className={`${styles.Pagination__Item} ${page == element ? styles.Pagination__Item_active : ''}`}>
				{element}
			</Link>
		}) }
		{ props.count -page > 5 ? <li className={`${styles.Pagination__Item} ${styles.Pagination__Item_dot}`}>...</li> : <React.Fragment/>}
		{page != props.count ? <Link to={`${pathname}?page=${page+1}`} className={styles.Pagination__Item}><Icons.ArrowIcon style={{transform: "rotate(180deg)"}}/></Link> : <React.Fragment/>}
	</ul>
}