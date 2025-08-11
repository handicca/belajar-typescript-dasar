import { sayHello } from "../src/sayHello";

describe("sayHello", () => {
  it("should say Hello, Handika", () => {
    expect(sayHello("Handika")).toBe("Hello, Handika");
  });
});
