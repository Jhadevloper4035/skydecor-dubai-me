import assert from "node:assert/strict";
import test from "node:test";

import { getProductFromApi, getProductsFromApi, localProducts } from "../lib/productsApi.js";

test("product API uses real records and does not fall back to demo products", async () => {
  const originalFetch = globalThis.fetch;
  try {
    assert.deepEqual(localProducts, []);
    globalThis.fetch = async () => ({
      ok: true,
      json: async () => ({ data: { product: { productCode: "SD-123", productName: "HPL" } } }),
    });
    const product = await getProductFromApi("sd-123");
    assert.equal(product.productCode, "SD-123");
    assert.equal(product.title, "HPL");

    globalThis.fetch = async () => ({ ok: true, json: async () => ({ data: {} }) });
    assert.equal(await getProductFromApi("missing"), null);

    globalThis.fetch = async () => { throw new Error("offline"); };
    assert.equal(await getProductFromApi("missing"), null);
    assert.equal(await getProductsFromApi(), null);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
