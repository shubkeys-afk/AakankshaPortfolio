import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Aerospace Engineer",
          "Space Systems Enthusiast 🚀",
          "Structural & Space Technology Researcher",
          "Passionate About Space Exploration 🌌",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;