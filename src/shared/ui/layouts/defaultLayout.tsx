import styles from './defaultLayout.module.scss';
import React from "react";

interface Props {
	children?: React.ReactNode
}

export default function DefaultLayout(props: Props) {
	return <main className={styles.DefaultLayout}>
		{props.children}
	</main>
}