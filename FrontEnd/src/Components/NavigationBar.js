import React  from "react";

import {Navbar} from "react-bootstrap";
import {Link} from "react-router-dom";

class NavigationBar  extends  React.Component{
render() {
    return(
        <Navbar bg="dark" variant="dark">
            <Link to={""} className="navbar-brand">
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/17/Tata_Tamo_Racemo.jpg" height={25} width={25} alt="Tata Tamo Racemo"/>
            </Link>
                <Link to={"add"} className="nav-link">
                    Ajouter Voiture
                </Link>
                <Link to={"list"} className="nav-link">
                    Liste Voiture
                </Link>
        </Navbar>);
}
}

export default NavigationBar;