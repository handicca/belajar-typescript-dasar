describe("Array", () => {
  it("should same with javascript", () => {
    const name: string[] = ["Mulyono", "Bowo", "Fufufafa"];
    const age: number[] = [30, 25, 36];

    console.info(name);
    console.info(age);
  });

  it("should support readonly array", () => {
    const hobbies: ReadonlyArray<string> = ["Membaca", "Menulis"];

    console.info(hobbies);
    console.info(hobbies[0]);
    console.info(hobbies[1]);

    // hobbies[1] = "Main game"; Error
  });

  it("should support readonly tuple", () => {
    const person: readonly [string, string, number] = ["Handika", "Syam", 20];

    console.info(person);
    console.info(person[0]);
    console.info(person[1]);
    console.info(person[2]);

    // person[1] = "Badung"; error
  });
});
