describe("Union", () => {
  it("should support in typescript", () => {
    let sample: string | number | boolean = "Han";
    console.info(sample);
    sample = 100;
    console.info(sample);
    sample = true;
    console.info(sample);
  });

  it("should support typeof operator", () => {
    function process(value: string | number | boolean) {
      if (typeof value === "string") {
        return value.toUpperCase();
      }
      if (typeof value === "number") {
        return value + 2;
      }
      if (typeof value === "boolean") {
        return !value;
      }
    }

    expect(process("han")).toBe("HAN");
    expect(process(20)).toBe(22);
    expect(process(true)).toBe(false);
  });
});
