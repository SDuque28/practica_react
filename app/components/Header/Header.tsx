import { NavLink } from "react-router";
import "./Header.css";

function Header() {
    let menu = [
        { nombre: "INICIO", enlace: "." },
        { nombre: "IMC", enlace: "IMC" },
        { nombre: "PPT", enlace: "PPT" }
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