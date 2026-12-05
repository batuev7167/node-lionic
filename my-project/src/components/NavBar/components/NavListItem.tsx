



export const NavListItem = ( { link, text } : { link: string, text: string } ) => {

    return (
        <li className="header-list-item">
            <a href={link} className="header-link">{text}</a>
        </li>
    )
}