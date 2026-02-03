import { Link } from "react-router";
import { Outlet } from "react-router";
export default function TercerMenu() {
    return (
        <div>
            <h1>Tercer Menu</h1>
            <nav>
                <ul>
                    <li>
                        <Link
                            to={"."}
                        >
                            Tercer Menu
                        </Link>
                    </li>
                    <li>
                        <Link
                            to={"item-interno"}
                        >
                            Item interno
                        </Link>
                    </li>
                </ul>
            </nav>
            <div>
                <Outlet />
            </div>
        </div>
    );
}