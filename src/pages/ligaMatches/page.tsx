import React, {useState} from "react";
import Pagination from "@/widgets/pagination/pagination.tsx";
import Header from "@/widgets/header/header.tsx";
import {useNavigate, useParams, useSearchParams} from "react-router-dom";
import styles from "./ligaMatches.module.scss";
import {DatePicker} from "@mui/x-date-pickers";
import Icons from "@/shared/icons/icons.ts";
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import useMatches from "@/features/hooks/useMatches.ts";

dayjs.extend(customParseFormat);

const StatusMatch = {
	"TIMED": "Запланирован",
	"SCHEDULED": "Запланирован",
	"LIVE": "В прямом эфире",
	"IN_PLAY": "В игре",
	"PAUSED" : "Пауза",
	"FINISHED" : "Завершен",
	"POSTPONED": "Отложен",
	"SUSPENDED": "Приостановлен",
	"CANCELED": "Отменен"
}

export default function LigaPage() {
	const [ startDate, setStarDate ] = useState<dayjs.Dayjs | null>(null);
	const [ endDate, setEndDate ] = useState<dayjs.Dayjs | null>(null);
	const { idLiga } = useParams();
	const [searchParams] = useSearchParams();
	const page = searchParams.get("page") ?? "1";
	const navigate = useNavigate();
	if ( idLiga == undefined ) {
		navigate("/")
	}
	const { data, isPending, error, isFetching } = useMatches({id: Number(idLiga)});

	if (isFetching) return <div>Первичная загрузка...</div>;
	if (isPending) return <div>Загрузка...</div>;
	if (error) return <div>Ошибка</div>;

	const commandName = data.competition.name;
	const matches = data.matches.filter((element) => {
		const matchDate = dayjs(element.utcDate.split("T")[0], 'YYYY-MM-DD');
		if ( startDate == null || endDate == null ) return true;
		return matchDate.isAfter(startDate, 'day') && matchDate.isBefore(endDate, 'day');
	});
	const paginatedMatches = matches.slice((Number(page)-1)*16, Number(page)*16);
	return <React.Fragment>
		<Header/>
		<p className={styles.CommandName}>{`Команды > ${commandName}`}</p>
		<div className={styles.DatePicker}>
			<p>Матчи с</p>
			<DatePicker
				value={startDate}
				onChange={(value) => setStarDate(value)}
				slotProps={{
					textField: {
						sx: {
							backgroundColor: "white",
							borderRadius: "7px",
							border: "1px solid #6B7280",
						}
					}
				}}
				slots={{
					openPickerIcon: Icons.CalendarIcon
				}}
			/>
			<p>по</p>
			<DatePicker
				value={endDate}
				onChange={(value) => setEndDate(value)}
				slotProps={{
					textField: {
						sx: {
							backgroundColor: "white",
							borderRadius: "7px",
							border: "1px solid #6B7280",
						}
					}
				}}
				slots={{
					openPickerIcon: Icons.CalendarIcon
				}}
			/>
		</div>
		<div className={styles.Container}>
			<table className={styles.Table}>
				<tbody>
				{ paginatedMatches.map((match) => {
					const [datePart, timePart] = match.utcDate?.split("T") || [];
					const time = timePart?.split(":").slice(0, 2).join(":") || "TBD";

					const isFinished = match.status === "FINISHED";
					const homeName = match.homeTeam?.name || "TBD";
					const awayName = match.awayTeam?.name || "TBD";

					const halfTimeHome = match.score?.halfTime?.home ?? null;
					const halfTimeAway = match.score?.halfTime?.away ?? null;
					const halfTimeStr = (halfTimeHome !== null) ? `(${halfTimeHome}:${halfTimeAway})` : "";

					const fullTimeHome = match.score?.fullTime?.home ?? "-";
					const fullTimeAway = match.score?.fullTime?.away ?? "-";

					return (
						<tr key={match.id}>
							<td>{datePart}</td>
							<td>{time}</td>
							<td>{StatusMatch?.[match.status] || match.status}</td>
							<td>{`${homeName} - ${awayName}`}</td>
							{isFinished && (
								<td>{`${fullTimeHome}:${fullTimeAway} ${halfTimeStr}`.trim()}</td>
							)}
						</tr>
					);
				})}
				</tbody>
			</table>
		</div>
		<Pagination count={Math.ceil(matches.length / 16)}/>
	</React.Fragment>
}