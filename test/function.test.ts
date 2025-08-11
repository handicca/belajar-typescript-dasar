describe("Function", () => {
  it("Should support in typescript", () => {
    function sayHello(name: string): string {
      return `Hello, ${name}!`;
    }

    expect(sayHello("Han")).toBe("Hello, Han!");

    function printHello(name: string): void {
      console.info(`Hello, ${name}!`);
    }

    printHello("Han");
  });

  it("should support default parameter", () => {
    function sayHello(name: string = "Guest"): string {
      return `Hello, ${name}!`;
    }

    expect(sayHello()).toBe("Hello, Guest!");
  });

  it("should support rest parameter", () => {
    function sum(...values: number[]): number {
      let total = 0;
      for (const value of values) {
        total += value;
      }
      return total;
    }

    expect(sum(1, 2, 3, 4, 5)).toBe(15);
  });

  it("should support optional parameter", () => {
    function sayHello(firstName: string, lastName?: string): string {
      if (lastName) return `Hello, ${firstName} ${lastName}`;
      else return `Hello, ${firstName}`;
    }

    expect(sayHello("Handika")).toBe("Hello, Handika");
    expect(sayHello("Handika Syam")).toBe("Hello, Handika Syam");
  });

  it("should support function overloading", () => {
    function callMe(value: number): number;
    function callMe(value: string): string;
    function callMe(value: any) {
      if (typeof value === "number") {
        return value * 10;
      } else if (typeof value === "string") {
        return value.toUpperCase();
      }
    }

    expect(callMe(10)).toBe(100);
    expect(callMe("handika")).toBe("HANDIKA");
  });

  it("should support function as parameter", () => {
    function sayHello(name: string, fn: (name: string) => string): string {
      return `Hello, ${fn(name)}`;
    }

    function toUpper(name: string): string {
      return name.toUpperCase();
    }

    expect(sayHello("Han", toUpper)).toBe("Hello, HAN");
    expect(sayHello("Han", (name: string): string => name.toUpperCase())).toBe(
      "Hello, HAN"
    );
  });
});
