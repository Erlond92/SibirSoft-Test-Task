import styles from "./search.module.scss";
import Icons from "@/shared/icons/icons.ts";
import {useState} from "react";
import {useDispatch} from "react-redux";
import {changeText} from "@/features/redux/searchSlice.ts";

export default function Search() {
	const [ isActivate, setIsActivate ] = useState(false);
	const dispatch = useDispatch();


	return <label htmlFor={"searchInput"} className={`${styles.Search} ${isActivate ? styles.Search_focus : ''}`}>
		<Icons.SearchIcon className={styles.Search__Icon}/>
		<input
			className={styles.Search__Input}
			type="search"
			id={"searchInput"}
			placeholder={"Search"}
			onFocus={() => setIsActivate(true)}
			onBlur={() => setIsActivate(false)}
			onChange={(event) => {
				dispatch(changeText(event.target.value));
			}}
		/>
	</label>
}