import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Layout from './Pages/Layout';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Layout />} >
                    
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
