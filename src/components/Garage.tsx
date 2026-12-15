

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { ICar } from "../models/ICar";
import carsData from "../data/cars.json";
import "../styles/Garage.css";
import bild from "../assets/cars/1.png"

const carImages = import.meta.glob(
    "../assets/cars/*.{png,jpg,jpeg,webp}",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
) as Record<string, string>;

const getCarImage = (carId: number): string | undefined => {
    return carImages[`../assets/cars/${carId}.png`]
        ?? carImages[`../assets/cars/${carId}.jpg`]
        ?? carImages[`../assets/cars/${carId}.jpeg`]
        ?? carImages[`../assets/cars/${carId}.webp`];
};

interface IPlayerCard {
    carId: number;
    amount: number;
}

const cars: ICar[] = carsData;

// Testdaten: Später durch Backend-Daten ersetzen
const playerCards: IPlayerCard[] = [
    { carId: 1, amount: 2 },
    { carId: 2, amount: 1 }
];



function Garage() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [rarity, setRarity] = useState("Alle");
    const [minPs, setMinPs] = useState("");
    const [maxPs, setMaxPs] = useState("");
    const [sort, setSort] = useState("default");
    const [selectedCar, setSelectedCar] = useState<ICar | null>(null);

    const getAmount = (carId: number): number => {
        return playerCards.find(card => card.carId === carId)?.amount ?? 0;
    };

    const unlockedCount = cars.filter(
        car => getAmount(car.id) > 0
    ).length;

    const duplicateCount = playerCards.reduce(
        (total, card) => total + Math.max(0, card.amount - 1),
        0
    );

    const totalOwned = playerCards.reduce(
        (total, card) => total + card.amount,
        0
    );

    let filteredCars = cars.filter(car => {
        const matchesSearch =
            car.name.toLowerCase().includes(search.toLowerCase());

        const matchesRarity =
            rarity === "Alle" || car.rarity === rarity;

        const matchesMinPs =
            minPs === "" || car.horsepower >= Number(minPs);

        const matchesMaxPs =
            maxPs === "" || car.horsepower <= Number(maxPs);

        return (
            matchesSearch &&
            matchesRarity &&
            matchesMinPs &&
            matchesMaxPs
        );
    });

    if (sort === "ps-high") {
        filteredCars.sort((a, b) => b.horsepower - a.horsepower);
    }

    if (sort === "ps-low") {
        filteredCars.sort((a, b) => a.horsepower - b.horsepower);
    }

    if (sort === "name") {
        filteredCars.sort((a, b) => a.name.localeCompare(b.name));
    }

    return (
        <div className="garage-page">

            <header className="garage-header">

                <button
                    className="back-button"
                    onClick={() => navigate("/")}
                >
                    ← ZURÜCK
                </button>

                <h1>MY GARAGE</h1>

                <div className="garage-counter">
                    <span>DEINE SAMMLUNG</span>
                    <strong>{unlockedCount} / {cars.length}</strong>
                </div>

            </header>

            <section className="collection-info">

                <div>
                    <span>FREIGESCHALTET</span>
                    <strong>{unlockedCount} / {cars.length}</strong>
                </div>

                <div>
                    <span>DOPPELTE KARTEN</span>
                    <strong>{duplicateCount}</strong>
                </div>

                <div>
                    <span>GESAMTE KARTEN</span>
                    <strong>{totalOwned}</strong>
                </div>

            </section>

            <section className="garage-filters">

                <input
                    type="text"
                    placeholder="🔍 Auto suchen..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={rarity}
                    onChange={e => setRarity(e.target.value)}
                >
                    <option value="Alle">Alle Seltenheiten</option>
                    <option value="Common">Common</option>
                    <option value="Rare">Rare</option>
                    <option value="Epic">Epic</option>
                    <option value="Legendary">Legendary</option>
                </select>

                <input
                    type="number"
                    placeholder="Min. PS"
                    value={minPs}
                    onChange={e => setMinPs(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Max. PS"
                    value={maxPs}
                    onChange={e => setMaxPs(e.target.value)}
                />

                <select
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                >
                    <option value="default">Standard</option>
                    <option value="ps-high">PS: Hoch → Niedrig</option>
                    <option value="ps-low">PS: Niedrig → Hoch</option>
                    <option value="name">Name: A → Z</option>
                </select>

            </section>

            <div className="garage-results">
                {filteredCars.length} KARTEN GEFUNDEN
            </div>

            <section className="car-grid">

                {filteredCars.map(car => {
                    const amount = getAmount(car.id);
                    const unlocked = amount > 0;

                    return (
                        <article
                            key={car.id}
                            className={`car-card ${unlocked ? "unlocked" : "locked"} rarity-${car.rarity.toLowerCase()}`}
                            onClick={() => unlocked && setSelectedCar(car)}
                        >

                            <div className="card-rarity">
                                {unlocked ? car.rarity.toUpperCase() : "???"}
                            </div>

                            <div className="card-image-container">

                                <img
                                    src={getCarImage(car.id)}
                                    alt={car.name}
                                    className="car-card-image"
                                />

                                {!unlocked && (
                                    <div className="locked-overlay">
                                        <span>?</span>
                                    </div>
                                )}

                            </div>

                            <div className="card-details">

                                <h2>
                                    {unlocked ? car.name : "Unbekannt"}
                                </h2>

                                {unlocked ? (
                                    <>
                                        <div className="card-stats">
                                            <span>{car.horsepower} PS</span>
                                            <span>{car.ccm} ccm</span>
                                        </div>

                                        <div className="card-country">
                                            {car.top_speed} km/h
                                        </div>

                                        {amount > 1 && (
                                            <div className="duplicate-badge">
                                                × {amount}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="unknown-text">
                                        Noch nicht freigeschaltet
                                    </div>
                                )}

                            </div>

                        </article>
                    );
                })}

            </section>

            {filteredCars.length === 0 && (
                <div className="no-results">
                    Keine Karten gefunden.
                </div>
            )}

            {selectedCar && (
                <div
                    className="car-modal-overlay"
                    onClick={() => setSelectedCar(null)}
                >
                    <div
                        className="car-modal"
                        onClick={e => e.stopPropagation()}
                    >
                        <button
                            className="modal-close"
                            onClick={() => setSelectedCar(null)}
                        >
                            ✕
                        </button>

                        <span className={`modal-rarity rarity-${selectedCar.rarity.toLowerCase()}`}>
                {selectedCar.rarity.toUpperCase()}
            </span>

                        <h2>{selectedCar.name}</h2>

                        <img
                            src={getCarImage(selectedCar.id)}
                            alt={selectedCar.name}
                            className="modal-car-image"
                        />

                        <div className="modal-stats">
                            <div>
                                <span>HORSEPOWER</span>
                                <strong>{selectedCar.horsepower} PS</strong>
                            </div>

                            <div>
                                <span>TOP SPEED</span>
                                <strong>{selectedCar.top_speed} km/h</strong>
                            </div>

                            <div>
                                <span>0–100 KM/H</span>
                                <strong>{selectedCar.zero_to_hundred} s</strong>
                            </div>

                            <div>
                                <span>CCM</span>
                                <strong>{selectedCar.ccm}</strong>
                            </div>

                            <div>
                                <span>CYLINDER</span>
                                <strong>{selectedCar.cylinder}</strong>
                            </div>

                            <div>
                                <span>RANKING</span>
                                <strong>{selectedCar.ranking}</strong>
                            </div>
                        </div>

                        <button
                            className="modal-close-button"
                            onClick={() => setSelectedCar(null)}
                        >
                            SCHLIESSEN
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Garage;
