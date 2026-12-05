import { wards } from "../data/wardsData.js";

export function getWards(req, res) {
  res.json(wards);
}

export function getWardById(req, res) {
  const id = Number(req.params.id);
  const ward = wards.find((w) => w.id === id);

  if (!ward) {
    return res.status(404).json({ message: "Ward not found" });
  }

  res.json(ward);
}
