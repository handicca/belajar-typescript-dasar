describe("Any", () => {
  it("should support in typescript", () => {
    const person: any = {
      id: 1,
      name: "Handika",
      age: 20,
    };

    person.age = 21;
    person.country = "Indonesia";

    console.info(person);
  });
});
