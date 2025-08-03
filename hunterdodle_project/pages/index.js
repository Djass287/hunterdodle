import { useState } from "react";

const hunters = [
  { id: 1, name: "Gon Freecss", img: "/images/gon.png" },
  { id: 2, name: "Killua Zoldyck", img: "/images/killua.png" },
  { id: 3, name: "Kurapika", img: "/images/kurapika.png" },
  { id: 4, name: "Leorio Paradinight", img: "/images/leorio.png" }
];

export default function Home() {
  const [selectedHunter, setSelectedHunter] = useState(null);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");

  const startGame = (hunter) => {
    setSelectedHunter(hunter);
    setMessage("");
    setGuess("");
  };

  const checkGuess = () => {
    if (!guess) {
      setMessage("Please enter a guess.");
      return;
    }
    if (guess.toLowerCase() === selectedHunter.name.toLowerCase()) {
      setMessage("🎉 Correct! You guessed the Hunter.");
    } else {
      setMessage("❌ Wrong guess, try again!");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20, fontFamily: "Arial" }}>
      <h1>Hunterdodle - Devine le Hunter!</h1>
      {!selectedHunter ? (
        <>
          <p>Choisis un Hunter pour commencer:</p>
          <div style={{ display: "flex", gap: 10 }}>
            {hunters.map((hunter) => (
              <div key={hunter.id} style={{ cursor: "pointer" }} onClick={() => startGame(hunter)}>
                <img src={hunter.img} alt={hunter.name} width={100} />
                <p style={{ textAlign: "center" }}>{hunter.name}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <p>Devine le nom du Hunter affiché (indice: c'est l'image ci-dessous):</p>
          <img src={selectedHunter.img} alt="hunter" width={150} style={{ filter: "blur(5px)" }} />
          <input
            type="text"
            placeholder="Ton guess ici"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            style={{ padding: 8, width: "100%", marginTop: 10, fontSize: 16 }}
          />
          <button onClick={checkGuess} style={{ marginTop: 10, padding: "8px 16px", fontSize: 16 }}>
            Valider
          </button>
          <p>{message}</p>
          <button onClick={() => setSelectedHunter(null)} style={{ marginTop: 10 }}>
            Recommencer
          </button>
        </>
      )}
    </div>
  );
}