import './styles.css'
import {NavListItem} from "./components/NavListItem.tsx";


type NavInfo = {
    link: string,
    text: string,
}

const navItems : NavInfo[] = [
    { link: '#', text: 'Home' },
    { link: '#services', text: 'Services' },
    { link: '#articles', text: 'Articles' },
    { link: '#clients', text: 'Clients' },
    { link: '#join-us', text: 'Join Us' },
]

export const NavBar = () => {

    return (
        <header className="header">
            <div className="container flex header-container">
                <a href="#" className="header-logo">
                    <img src="img/logo .svg" alt="Lionic Logo"/>
                </a>
                <nav className="header-nav">
                    <ul className="header-list list-reset flex">
                        {
                            navItems.map((item: NavInfo) => <NavListItem link={item.link} text={item.text} />)
                        }
                    </ul>
                </nav>
                <button className="btn header-btn btn-reset" type="button">
                    Free Trial
                </button>
            </div>
        </header>
    )
}


