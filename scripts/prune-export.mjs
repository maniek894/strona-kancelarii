import { rm } from "node:fs/promises";

// Next.js wymaga co najmniej jednego adresu przy eksporcie.
// Pusta lista publikacji generuje techniczny adres 404 — nie wrzucamy go na hosting.
await rm("out/okiem-radcy-prawnego/brak-publikacji", { recursive: true, force: true });
