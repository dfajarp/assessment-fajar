"use client";

import React, { useState } from "react";

const Jokes = () => {
  const [joke, setJoke] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPunchline, setShowPunchline] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  const fetchJokes = async () => {
    setLoading(true);
    setShowSetup(false);
    setShowPunchline(false);
    try {
      const res = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );
      if (!res.ok) throw new Error("failed to fetch!");

      const data = await res.json();
      setJoke(data);
      setShowSetup(true);
      setHasFetched(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const revealPunchline = () => {
    setShowPunchline(true);
    playLaugh();
  };

  const playLaugh = () => {
    const audio = new Audio("/sounds/laughing.mp3");
    audio.play();
  };

  return (
    <div className="mx-auto text-center p-4">
      <p className="mt-12 text-4xl font-semibold">
        Aku punya jokes nih buat kamu, tertarik ?{" "}
      </p>

      {!hasFetched && (
        <button
          className="btn btn-outline mt-8"
          onClick={fetchJokes}
          disabled={loading}
        >
          {loading ? "Loading..." : "Mau dong Liat"}
        </button>
      )}

      {loading && hasFetched && <p className="mt-8 text-xl">Mencari jokes...</p>}

      {showSetup && !loading && (
        <>
          <p className="mt-12 text-3xl">{joke.setup}</p>

          {!showPunchline ? (
             <button
             className="btn btn-outline mt-12"
             onClick={revealPunchline}
           >
             Apaantuh ?
           </button>
          ) : (
            <>
              <p className="mt-12 text-3xl">
                {joke.punchline}
              </p>

              <button
                className="btn btn-outline mt-12"
                onClick={fetchJokes}
              >
                Lagi dong
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Jokes;
