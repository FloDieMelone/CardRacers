
import "./../styles/Settings.css";
import { useState, useEffect } from "react";

interface ISettings {
    player1: string;
    player2: string;
    winningPoints: number;
    masterVolume: number;
    musicVolume: number;
    effectsVolume: number;
    muteAll: boolean;
    backgroundMusic: boolean;
    gameSounds: boolean;
    buttonSounds: boolean;
}

const defaultSettings: ISettings = {
    player1: "Player 1",
    player2: "Player 2",
    winningPoints: 10,
    masterVolume: 100,
    musicVolume: 50,
    effectsVolume: 70,
    muteAll: false,
    backgroundMusic: true,
    gameSounds: true,
    buttonSounds: true
};

const Settings = () => {

    // Settings laden
    const [settings, setSettings] = useState<ISettings>(() => {
        const savedSettings = localStorage.getItem("autoQuartettSettings");

        if (savedSettings) {
            try {
                return {
                    ...defaultSettings,
                    ...JSON.parse(savedSettings)
                };
            } catch {
                return defaultSettings;
            }
        }

        return defaultSettings;
    });

    // Settings automatisch speichern
    useEffect(() => {
        localStorage.setItem(
            "autoQuartettSettings",
            JSON.stringify(settings)
        );
    }, [settings]);

    return (
        <div className="settings">

            <h1>Settings</h1>

            <h2>Game Settings</h2>

            <label>Player 1</label>
            <input
                type="text"
                value={settings.player1}
                onChange={e => setSettings({
                    ...settings,
                    player1: e.target.value
                })}
            />

            <label>Player 2</label>
            <input
                type="text"
                value={settings.player2}
                onChange={e => setSettings({
                    ...settings,
                    player2: e.target.value
                })}
            />

            <label>Winning Points: {settings.winningPoints}</label>
            <input
                type="range"
                min="1"
                max="50"
                value={settings.winningPoints}
                onChange={e => setSettings({
                    ...settings,
                    winningPoints: Number(e.target.value)
                })}
            />

            <h2>Audio Settings</h2>

            <label>Master Volume: {settings.masterVolume}%</label>
            <input
                type="range"
                min="0"
                max="100"
                value={settings.masterVolume}
                onChange={e => setSettings({
                    ...settings,
                    masterVolume: Number(e.target.value)
                })}
            />

            <label>Music Volume: {settings.musicVolume}%</label>
            <input
                type="range"
                min="0"
                max="100"
                value={settings.musicVolume}
                onChange={e => setSettings({
                    ...settings,
                    musicVolume: Number(e.target.value)
                })}
            />

            <label>Effects Volume: {settings.effectsVolume}%</label>
            <input
                type="range"
                min="0"
                max="100"
                value={settings.effectsVolume}
                onChange={e => setSettings({
                    ...settings,
                    effectsVolume: Number(e.target.value)
                })}
            />

            <h3>Sound Options</h3>

            <label>
                <input
                    type="checkbox"
                    checked={settings.muteAll}
                    onChange={e => setSettings({
                        ...settings,
                        muteAll: e.target.checked
                    })}
                />
                Mute All
            </label>

            <label>
                <input
                    type="checkbox"
                    checked={settings.backgroundMusic}
                    onChange={e => setSettings({
                        ...settings,
                        backgroundMusic: e.target.checked
                    })}
                />
                Background Music
            </label>

            <label>
                <input
                    type="checkbox"
                    checked={settings.gameSounds}
                    onChange={e => setSettings({
                        ...settings,
                        gameSounds: e.target.checked
                    })}
                />
                Game Sounds
            </label>

            <label>
                <input
                    type="checkbox"
                    checked={settings.buttonSounds}
                    onChange={e => setSettings({
                        ...settings,
                        buttonSounds: e.target.checked
                    })}
                />
                Button Sounds
            </label>

            <button
                className="settings-button"
                onClick={() => window.location.href = "/"}
            >
                BACK TO MENU
            </button>

        </div>
    );
};

export default Settings;
