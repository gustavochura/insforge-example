import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  clientPrefix: "VITE_",
  client: {
    VITE_INSFORGE_URL: z.string().url(),
    VITE_INSFORGE_ANON_KEY: z.string().min(1),
  },
  server: {},
  runtimeEnv: import.meta.env,
  emptyStringAsUndefined: true,
});
