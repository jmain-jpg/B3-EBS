export function skuRestockCosts(stock, available, quantity, purchaseTotal) {
  const previousCost = Number(stock.skuAverageUnitCost ?? stock.unitCost ?? stock.productionCost ?? 0);
  const oldCost = Number.isFinite(previousCost) && previousCost >= 0 ? previousCost : 0;
  const latestPurchaseUnitCost = purchaseTotal / quantity;
  const skuAverageUnitCost = (available * oldCost + purchaseTotal) / (available + quantity);
  const unitCost = Number.isInteger(latestPurchaseUnitCost) && (!available || oldCost === latestPurchaseUnitCost)
    ? latestPurchaseUnitCost
    : Math.round(skuAverageUnitCost / 10) * 10;
  return { unitCost, productionCost: unitCost, latestPurchaseUnitCost, skuAverageUnitCost };
}
