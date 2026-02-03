import { NavLink } from "react-router";

function Header() {
    let menu = [
        { nombre: "Inicio", enlace: "." },
        { nombre: "Saludo", enlace: "segundo-menu" },
        { nombre: "Menu 3", enlace: "tercer-menu" }
    ]
    return (
        <header>
            <nav>
                <ul>
                    {
                        menu.map((item, index) => (
                            <li>
                                <NavLink
                                    to={item.enlace}
                                >
                                    {item.nombre}
                                </NavLink>
                            </li>
                        )
                        )}
                </ul>
            </nav>
        </header>
    );
}
export default Header;