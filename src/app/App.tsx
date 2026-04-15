import AppRouter from "@/app/AppRouter.tsx";
import '@/app/cleaner.css';
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {Provider} from "react-redux";
import store from "@/features/redux/store.ts";
import {LocalizationProvider} from "@mui/x-date-pickers";
import {ruRU} from "@mui/x-date-pickers/locales";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";


const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
    },
  },
});


export default function App() {

  return <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        adapterLocale={"ru"}
        localeText={ruRU.components.MuiLocalizationProvider.defaultProps.localeText}
      >
        <AppRouter/>
      </LocalizationProvider>
    </Provider>
  </QueryClientProvider>
}