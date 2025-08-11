import type { Category, Product } from "../src/typeAliases";

describe("Type Aliases", () => {
  it("should support in typescript", () => {
    const category: Category = {
      id: "12zbd",
      name: "handphone",
    };

    const product: Product = {
      id: "13sad",
      name: "snamsnug x12",
      price: 1999999,
      category: category,
    };

    console.info(category);
    console.info(product);
  });
});
