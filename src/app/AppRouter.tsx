import {BrowserRouter, Route, Routes} from "react-router-dom";
import HomePage from "@/pages/home/page.tsx";
import DefaultLayout from "@/shared/ui/layouts/defaultLayout.tsx";
import TeamsPage from "@/pages/teamsPage/page.tsx";
import TeamPage from "@/pages/teamPage/page.tsx";
import LigaPage from "@/pages/ligaMatches/page.tsx";

export default function AppRouter() {
	return <BrowserRouter>
		<DefaultLayout>
			<Routes>
				<Route path={"/"} element={<HomePage/>}/>
				<Route path={"/teams/:idTeam"} element={<TeamPage/>}/>
				<Route path={"/teams"} element={<TeamsPage/>}/>
				<Route path={"/:idLiga"} element={<LigaPage/>}/>
			</Routes>
		</DefaultLayout>
	</BrowserRouter>
}