describe("Object Type", () => {
  it("should support in typescript", () => {
    const person: { id: string; name: string; hobbies?: string[] } = {
      id: "45dsdf",
      name: "Handika",
    };
    console.info(person);

    person.id = "543dsd";
    person.name = "Ridho";
    console.info(person);
  });
});
