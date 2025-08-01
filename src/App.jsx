import React, { useState } from "react";
import { motion } from "motion/react";

const App = () => {
  const [isSmall, setIsSmall] = useState(true);

  return (
    <div className="grid place-items-center min-h-dvh grid-cols-1 grid-rows-1">
      <motion.div
        layout
        style={{
          flexDirection: isSmall ? "row" : "column",
          padding: isSmall ? "8px" : "24px",
          borderRadius: "12px",
        }}
        className="relative flex cursor-pointer items-center justify-center gap-2 bg-[#c3a6cb] text-center leading-snug text-black"
      >
        <motion.div
          layout
          style={{ width: isSmall ? "35px" : "80px" }}
          className="mx-auto grid aspect-square place-items-center rounded-full border-2 border-white bg-black shadow-xl *:[grid-area:1/1]"
        >
          <img
            src="https://images.unsplash.com/photo-1458560871784-56d23406c091?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bXVzaWN8ZW58MHx8MHx8fDA%3D"
            className="h-[25%] w-[25%] animate-spin rounded-full object-cover"
          />
          <span className="z-10 block aspect-square w-[8%] rounded-full bg-black" />
        </motion.div>
        <motion.div style={{ fontSize: isSmall ? "12px" : "16px" }} layout>
          <p className="font-bold">Interstellar</p>
          <p>Hans Zimmer</p>
        </motion.div>
      </motion.div>

      <button
        onClick={() => setIsSmall((small) => !small)}
        className="flex cursor-pointer items-center justify-center gap-2 
        rounded-lg bg-white px-3 py-1 text-md mb-4 self-end border border-neutral-200"
      >
        Toggle layout ({isSmall ? <>small</> : <>large</>})
      </button>
    </div>
  );
};

export default App;
