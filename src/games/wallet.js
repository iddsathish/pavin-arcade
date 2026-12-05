// Coins and shop purchases, saved in localStorage so they survive a reload.
const STORAGE_KEY = "pavin-wallet";

// Items priced in "coins" or in the robot-forged currency (`forged`), once the robots have made one.
export const SHOP_ITEMS = [
  { id: "blaster", name: "Plasma blaster", price: 250, currency: "coins", note: "A faster shot for space fights." },
  { id: "thrusters", name: "Turbo thrusters", price: 400, currency: "coins", note: "More speed when you fly." },
  { id: "shield", name: "Energy shield", price: 600, currency: "coins", note: "Absorbs the next hit." },
  { id: "gold-paint", name: "Gold robot paint", price: 20, currency: "forged", note: "Gleaming finish for the lab robots." },
  { id: "neon-trim", name: "Neon cabinet trim", price: 35, currency: "forged", note: "Bright edges for the arcade cabinets." },
];

export const FORGE_UNITS_PER_FUEL = 10;

export function currencyLabel(wallet, currency) {
  if (currency === "forged") return wallet.forged?.name ?? "forged credits";
  return "coins";
}

export function loadWallet(storage = globalThis.localStorage) {
  try {
    const data = JSON.parse(storage?.getItem(STORAGE_KEY) ?? "null");
    const forged = data?.forged && typeof data.forged.name === "string" && Number.isFinite(data.forged.units)
      ? { name: data.forged.name, units: data.forged.units }
      : null;
    return {
      coins: Number.isFinite(data?.coins) ? data.coins : 0,
      owned: Array.isArray(data?.owned) ? data.owned : [],
      forged,
    };
  } catch {
    return { coins: 0, owned: [], forged: null };
  }
}

export function saveWallet(wallet, storage = globalThis.localStorage) {
  storage?.setItem(STORAGE_KEY, JSON.stringify({ coins: wallet.coins, owned: wallet.owned, forged: wallet.forged }));
}

// The robots forge the named currency the first time. Later fuel converts into units of it.
export function forgeCurrency(wallet, name, storage) {
  if (wallet.forged) return { ok: false, message: `The robots already forged ${wallet.forged.name}.` };
  wallet.forged = { name, units: FORGE_UNITS_PER_FUEL };
  saveWallet(wallet, storage);
  return { ok: true, message: `Forged ${name}. You have ${FORGE_UNITS_PER_FUEL} units.` };
}

export function addForgedUnits(wallet, units, storage) {
  if (!wallet.forged) return;
  wallet.forged.units += units;
  saveWallet(wallet, storage);
}

export function earnCoins(wallet, amount, storage) {
  if (!(amount > 0)) return;
  wallet.coins += Math.floor(amount);
  saveWallet(wallet, storage);
}

export function buyItem(wallet, itemId, storage) {
  const item = SHOP_ITEMS.find((entry) => entry.id === itemId);
  if (!item) return { ok: false, message: "That item is not sold here." };
  if (wallet.owned.includes(item.id)) return { ok: false, message: `You already own the ${item.name}.` };
  const label = currencyLabel(wallet, item.currency);
  const balance = item.currency === "forged" ? wallet.forged?.units ?? 0 : wallet.coins;
  if (item.currency === "forged" && !wallet.forged) return { ok: false, message: "Forge a currency at the fuel room first." };
  if (balance < item.price) return { ok: false, message: `${item.name} costs ${item.price} ${label}. You have ${balance}.` };
  if (item.currency === "forged") wallet.forged.units -= item.price;
  else wallet.coins -= item.price;
  wallet.owned.push(item.id);
  saveWallet(wallet, storage);
  return { ok: true, message: `Bought the ${item.name}.` };
}
