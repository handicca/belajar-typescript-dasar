import { CustomerType, type Customer } from "../src/enum";

describe("Enum", () => {
  it("should support in typescript", () => {
    const customer: Customer = {
      id: "3234dfs",
      name: "Handika",
      type: CustomerType.PLATINUM,
    };

    console.log(customer);
  });
});
