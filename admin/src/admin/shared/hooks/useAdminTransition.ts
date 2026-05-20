import { useState } from "react";

export function useAdminTransition() {
  const [active, setActive] = useState(false);
  return {
    active,
    finish: () => setActive(false),
    start: () => setActive(true),
  };
}
