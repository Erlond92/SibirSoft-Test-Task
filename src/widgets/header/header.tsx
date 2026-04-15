import styles from '@/widgets/header/header.module.scss';
import React from "react";
import {Link, useLocation} from "react-router-dom";

interface SwitchItemType {
	name: string,
	path: string,
}

function SwitchItem({item}: {item: SwitchItemType}) {
	const location = useLocation();
	const pathname = location.pathname;

	return <Link className={`${styles.SwitchItem} ${pathname == item.path ? styles.SwitchItem__activate : ''}`} to={item.path}>
		{item.name}
	</Link>
}

const switcherItems: SwitchItemType[] = [
	{
		name: "Лиги",
		path: "/",
	},
	{
		name: "Команды",
		path: "/teams"
	}
]

export default function Header() {

	return <header className={styles.Header}>
		<img src={"/logo.png"} alt={"Logo"} className={styles.Header__LogoImg}/>
		<div className={styles.Header__Switcher}>
			{ switcherItems.map((item, index) => {
				return <React.Fragment key={`switch-item-${index}`}>
					<SwitchItem item={item}/>
				</React.Fragment>
				})
			}
		</div>
	</header>
}