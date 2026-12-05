// Coins and shop purchases, saved in localStorage so they survive a reload.
const STORAGE_KEY = "pavin-wallet";

export const SHOP_ITEMS = [
  { id: "blaster", name: "Plasma blaster", price: 250, note: "A faster shot for space fights." },
  { id: "thrusters", name: "Turbo thrusters", price: 400, note: "More speed when you fly." },
  { id: "shield", name: "Energy shield", price: 600, note: "Absorbs the next hit." },
];

export function loadWallet(storage = globalThis.localStorage) {
  try {
    const data = JSON.parse(storage?.getItem(STORAGE_KEY) ?? "null");
    return {
      coins: Number.isFinite(data?.coins) ? data.coins : 0,
      owned: Array.isArray(data?.owned) ? data.owned : [],
    };
  } catch {
    return { coins: 0, owned: [] };
  }
}

export function saveWallet(wallet, storage = globalThis.localStorage) {
  storage?.setItem(STORAGE_KEY, JSON.stringify({ coins: wallet.coins, owned: wallet.owned }));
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
  if (wallet.coins < item.price) return { ok: false, message: `${item.name} costs ${item.price} coins. You have ${wallet.coins}.` };
  wallet.coins -= item.price;
  wallet.owned.push(item.id);
  saveWallet(wallet, storage);
  return { ok: true, message: `Bought the ${item.name}.` };
}
