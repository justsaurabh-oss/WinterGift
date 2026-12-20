import Snowfall from "react-snowfall";

import { Button, Card, GiftIcon, Modal } from "@/components/ui";
import { useSecretSanta } from "@/hooks/useSecretSanta";
import data from "@/data.json";

import "@/app/styles.css";

const App = () => {
  const {
    friends,
    selectedFriend,
    password,
    isRevealed,
    error,
    openModal,
    closeModal,
    setPassword,
    checkPassword,
  } = useSecretSanta(data);

  return (
    <div className="app">
    <Snowfall />

    <Card
    title={
      <>
      🎅 Secret Santa 🤶
      <br />
      Christmas Gift Exchange 2026
      <br />
      Let the Festivities Begin!
      </>
    }
    description={
      <>
      Pick your name to discover who you're gifting this Christmas! 🎁
      <br />
      Spread joy, share smiles, and make someone's holiday magical!
      </>
    }
    >
    {friends.map((friend) => (
      <Button key={friend.name} onClick={() => openModal(friend)}>
      <GiftIcon className="gift-icon" />
      {friend.name}
      </Button>
    ))}
    </Card>

    {selectedFriend && (
      <Modal
      title={
        isRevealed
        ? "Your Secret Santa mission is..."
        : "Enter your secret password"
      }
      onClose={closeModal}
      >
      {!isRevealed ? (
        <div className="modal-body">
        <input
        type="password"
        className={`modal-input ${error ? "modal-input-error" : ""}`}
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && checkPassword()}
        autoFocus
        aria-label="Password"
        aria-invalid={!!error}
        />
        {error && <p className="modal-error">{error}</p>}
        <div className="modal-footer">
        <Button onClick={checkPassword}>Reveal My Match</Button>
        </div>
        </div>
      ) : (
        <div className="modal-result">
        <p className="modal-result-name">
        You're gifting to {selectedFriend.secretFriend}!
        </p>
        <span className="modal-result-emojis" aria-hidden="true">
        🎅 🎁 🤶
        </span>
        </div>
      )}
      </Modal>
    )}
    </div>
  );
};

export default App;
