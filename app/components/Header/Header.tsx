import { NavLink } from "react-router";
import "./Header.css";

function Header() {
    let menu = [
        { nombre: "INICIO", enlace: "." },
        { nombre: "IMC", enlace: "segundo-menu" },
        { nombre: "PPT", enlace: "tercer-menu" }
    ]
    return (
        <header>
            <nav>
                <ul>
                    {
                        menu.map((item) => (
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