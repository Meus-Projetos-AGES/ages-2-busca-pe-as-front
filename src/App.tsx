import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { QueryClientProvider } from 'react-query';
import { queryClient } from './services/queryClient';

const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <Router>
                <AppRoutes />
            </Router>
        </QueryClientProvider>
    );
};

export default App;
