export function skuRestockCosts(stock, available, quantity, purchaseTotal) {
  const previousCost = Number(stock.unitCost ?? stock.productionCost ?? 0);
  const oldCost = !Number.isFinite(previousCost) || previousCost < 0 ? 0
    : Number.isInteger(previousCost) ? previousCost : Math.round(previousCost / 10) * 10;
  const latestPurchaseUnitCost = purchaseTotal / quantity;
  const unroundedCost = (available * oldCost + purchaseTotal) / (available + quantity);
  const unitCost = Number.isInteger(latestPurchaseUnitCost) && (!available || oldCost === latestPurchaseUnitCost)
    ? latestPurchaseUnitCost
    : Math.round(unroundedCost / 10) * 10;
  return { unitCost, productionCost: unitCost, latestPurchaseUnitCost };
}
