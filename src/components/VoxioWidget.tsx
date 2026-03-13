"use client";

import { useEffect, useRef } from "react";
import { initVoxioAgent } from "voxioagent";

export default function VoxioWidget() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;

    const init = async () => {
      try {
        const apiKey = process.env.NEXT_PUBLIC_VOXA_API_KEY;

        if (!apiKey) {
          console.warn("Voxa Agent: Missing NEXT_PUBLIC_VOXA_API_KEY in .env");
          return;
        }

        await initVoxioAgent({
          apiKey: apiKey,
          position: {
            bottom: "50px",
            right: "50px",
          },
          floating: true,
        });

        initialized.current = true;
      } catch (error) {
        console.error("Failed to initialize Voxa Agent:", error);
      }
    };

    init();
  }, []);

  return null;
}
