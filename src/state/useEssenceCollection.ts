import { useEffect } from "react";
import { useGameStore } from "./useGameStore";

/**
 * Hook that automatically collects essence every 30 seconds
 * Call this once in your main Island screen
 */
export function useEssenceCollectionNow() {
  const collectEssence = useGameStore((state) => state.collectEssence);

  useEffect(() => {
    console.log("🌿 Collection hook mounted - collecting immediately");

    // Collect immediately on mount (catches up on
    //  any missed time)
    collectEssence();

    // Then collect every 30 seconds
    const interval = setInterval(() => {
      console.log("🌿 30 seconds passed - collecting essence");
      collectEssence();
    }, 30000); // 30 seconds

    // Cleanup on unmount
    return () => {
      console.log("🌿 Collection hook unmounted");
      clearInterval(interval);
    };
  }, [collectEssence]);
}