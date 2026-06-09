import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { BookingProvider } from './context/BookingContext';
import ToastContainer from './components/ui/ToastContainer';
import HomePage from './pages/HomePage';

const TrainingPage = lazy(() => import('./pages/TrainingPage'));
const VaptAssessmentPage = lazy(() => import('./pages/VaptAssessmentPage'));

function App() {
  return (
    <ToastProvider>
      <BookingProvider>
        <BrowserRouter>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/training" element={<TrainingPage />} />
              <Route path="/vapt-assessment" element={<VaptAssessmentPage />} />
            </Routes>
          </Suspense>
          <ToastContainer />
        </BrowserRouter>
      </BookingProvider>
    </ToastProvider>
  );
}

export default App;
