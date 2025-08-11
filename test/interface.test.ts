import type { Employee, Manager } from "../src/employee";
import type { Seller } from "../src/Seller";

describe("Interface", () => {
  it("should support in typescript", () => {
    const Isqure: Seller = {
      id: "12sid",
      name: "Isquare",
      nib: "4156ere",
      npwp: "783dsdfe",
    };

    Isqure.name = "Itriangle";
    // Isqure.nib = "432sfes"; error cannot mutate read-only property

    console.info(Isqure);
  });

  it("should support function interface", () => {
    interface AddFunction {
      (value1: number, value2: number): number;
    }

    const add: AddFunction = (value1, value2) => {
      return value1 + value2;
    };

    expect(add(2, 3)).toBe(5);
  });

  it("should support indexable interface", () => {
    interface StringArray {
      [index: number]: string;
    }

    const names: StringArray = ["Doni", "Dono", "Dona"];
    console.info(names);
  });

  it("should support indexable interface for non number index", () => {
    interface StringDictionary {
      [key: string]: string;
    }

    const person: StringDictionary = {
      name: "Handika",
      address: "Indonesia",
    };

    expect(person["name"]).toBe("Handika");
    expect(person["address"]).toBe("Indonesia");
  });

  it("should support extends interface", () => {
    const employee: Employee = {
      id: "123dse",
      name: "Ridho",
      division: "IT",
    };

    console.info(employee);

    const manager: Manager = {
      id: "45sef",
      name: "Handika",
      division: "IT",
      numberOfEmployee: 13,
    };

    console.info(manager);
  });

  it("should support function in interface", () => {
    interface Person {
      name: string;
      sayHello(name: string): string;
    }

    const doni: Person = {
      name: "Doni",
      sayHello(name) {
        return `Hello ${name}, My name is ${this.name}!`;
      },
    };

    console.info(doni.sayHello("Dodi"));
  });

  it("should support intersection types", () => {
    interface HasName {
      name: string;
    }

    interface HasId {
      id: string;
    }

    type Domain = HasId & HasName;

    const domain: Domain = {
      id: "1247dsf",
      name: "askdfjie",
    };

    console.info(domain);
  });
});
