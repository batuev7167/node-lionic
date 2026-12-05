import './App.css';
import './components/Services/style.css'
import'./components/Articles/style.css'
import './components/Clients/style.css'
import './components/Hero/style.css'
import './components/Footer/style.css'
import { Articles } from './components/Articles/Articles.tsx';
import { NavBar } from './components/NavBar/NavBar.tsx';
import { Services } from './components/Services/Services.tsx';
import { Clients } from './components/Clients/Clients.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import {Hero} from "./components/Hero/Hero.tsx";

export default function App() {
    return (
        <>
            <NavBar />

            <Hero/>

            {/* SERVICES SECTION */}
            <Services />

            {/* ARTICLES SECTION */}
            <Articles />

            {/* CLIENTS SECTION */}
            <Clients />

            {/* CONTACTS SECTION */}
            <Footer />

            {/* JOIN US SECTION */}
        </>
    );
}