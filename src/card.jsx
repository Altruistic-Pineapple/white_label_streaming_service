import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/card.css';
import stoneImage from '../Assets/Stone-Silk-5(1).jpg';

export default function LandscapeCard() {
    return (
        <div className="card" style={{ width: "18rem" }}>
            <img src={stoneImage} className="card-img-top" alt="Stone Silk" />
            <div className="card-overlay">
                <h5 className="overlay-title">Card title</h5>
                <button className="playbutton">▶</button>
            </div>
        </div>
    );
}