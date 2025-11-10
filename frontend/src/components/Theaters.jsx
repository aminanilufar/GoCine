import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

export default function Theatre(){
    return(
        <div className="theater">
            <Link to="/choosetheatre">Search for theatres in your city</Link>
        </div>
    );
}