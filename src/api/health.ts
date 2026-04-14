import { APP_NAME } from "../lib/config.ts";

export function getHealthResponse() {
  return {
    ok: true,
    service: APP_NAME
  };
}
