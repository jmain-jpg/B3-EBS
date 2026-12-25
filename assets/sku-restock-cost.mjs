export function skuRestockCosts(stock, available, quantity, purchaseTotal) {
  const previousCost = Number(stock.unitCost ?? stock.productionCost ?? 0);
  const oldCost = Number.isFinite(previousCost) && previousCost >= 0 ? previousCost : 0;
  const latestPurchaseUnitCost = purchaseTotal / quantity;
  const unitCost = (available * oldCost + purchaseTotal) / (available + quantity);
  return { unitCost, productionCost: unitCost, latestPurchaseUnitCost };
}
