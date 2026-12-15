import { configuredProviders } from "./uncle-wisdom.js";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  // Shows only which AI services have a key set, never the keys themselves.
  res.status(200).json({ status: "ok", service: "my-lobola", ai: configuredProviders(), time: new Date().toISOString() });
}
