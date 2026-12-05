import './styles.css'

export const NavBar = () => {

    return (
        <header className="header">
            <div className="container flex header-container">
                <a href="#" className="header-logo">
                    <img src="img/logo .svg" alt="Lionic Logo"/>
                </a>
                <nav className="header-nav">
                    <ul className="header-list list-reset flex">
                        <li className="header-list-item">
                            <a href="#" className="header-link">Home</a>
                        </li>
                        <li className="header-list-item">
                            <a href="#services" className="header-link">Services</a>
                        </li>
                        <li className="header-list-item">
                            <a href="#articles" className="header-link">Articles</a>
                        </li>
                        <li className="header-list-item">
                            <a href="#clients" className="header-link">Clients</a>
                        </li>
                        <li className="header-list-item">
                            <a href="#contacts" className="header-link">Contacts</a>
                        </li>
                        <li className="header-list-item">
                            <a href="#join-us" className="header-link">Join Us</a>
                        </li>
                    </ul>
                </nav>
                <button className="btn header-btn btn-reset" type="button">
                    Free Trial
                </button>
            </div>
        </header>
    )
}


