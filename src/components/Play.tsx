import {useState} from "react";
import {useNavigate} from "react-router-dom";
import "../styles/Play.css";

type Mode = "bot" | "online";
type Difficulty = "easy" | "medium" | "hard";

const ROUND_OPTIONS: number[] = [3, 5, 10];
const TIME_ESTIMATES: string[] = ["5min", "10min", "25min"];

const Play = () => {
    const navigate = useNavigate();
    const [mode, setMode] = useState<Mode>("bot");
    const [difficulty, setDifficulty] = useState<Difficulty>("medium");
    const [rounds, setRounds] = useState<number>(5);
    const [searching, setSearching] = useState(false);

    const getEstimatedTime = (rounds: number): string => {
        if (rounds === 3) {
            return TIME_ESTIMATES[0];
        } else if (rounds === 5) {
            return TIME_ESTIMATES[1];
        } else {
            return TIME_ESTIMATES[2];
        }
    }

    const handleModeChange = (value: string): void => {
        if (value === "bot" || value === "online") {
            setMode(value);
            setSearching(false);
        }
    };

    const startGame = (): void => {
        console.log(`Start: bot, ${difficulty}, ${rounds} rounds`);
    };

    const findMatch = (): void => {
        setSearching(true);
        navigate("/match"); // Bot
        // später: echte Matchmaking-Suche (WebSocket/Polling)
    };

    const cancelSearch = (): void => setSearching(false);

    return (
        <div className="play-container">
            <h1>MODE</h1>
            <select value={mode} onChange={e =>
                handleModeChange(e.target.value)}>
                <option value="bot">Play against a Bot</option>
                <option value="online">Play against a online Player</option>
            </select>

            {mode === "bot" && (
                <>
                    <h2>DIFFICULTY</h2>
                    <select value={difficulty}
                            onChange={e =>
                                setDifficulty(e.target.value as Difficulty)}>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>

                    <h2>ROUNDS</h2>
                    <select value={rounds}
                            onChange={e =>
                                setRounds(Number(e.target.value))}>
                        {ROUND_OPTIONS.map(r => (
                            <option key={r} value={r}>{r} rounds</option>
                        ))}
                    </select>
                    <p>ESTIMATED TIME: {getEstimatedTime(rounds)}</p>

                    <button onClick={startGame}>PLAY</button>
                </>
            )}

            {mode === "online" && (
                searching ? (
                    <div>
                        <p>Searching for opponent...</p>
                        <button onClick={cancelSearch}>CANCEL</button>
                    </div>
                ) : (
                    <button onClick={findMatch}>FIND MATCH</button>
                )
            )}
        </div>
    );
};

export default Play;