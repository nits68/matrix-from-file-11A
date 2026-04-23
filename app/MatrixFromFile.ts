import fs from "fs";

export default class MatrixFromFile {
  #m: number[][] = [];

  get m(): number[][] {
    return this.#m;
  }

  get matrixKiíráshoz(): string {
    let vissza: string = "";
    for (const e of this.#m) {
      vissza += `\t${e.join(" ")}\n`;
    }
    return vissza;
  }

  get sorokSzáma(): number {
    return this.#m.length;
  }

  get oszlopokSzáma(): number {
    return this.#m[0].length;
  }

  get maxÉrték(): number {
    let maximum: number = 0;
    for (let sorIndex = 0; sorIndex < this.sorokSzáma; sorIndex++) {
      for (let oszlopIndex = 0; oszlopIndex < this.oszlopokSzáma; oszlopIndex++) {
        if (this.#m[sorIndex][oszlopIndex] > maximum) {
          maximum = this.#m[sorIndex][oszlopIndex];
        }
      }
    }
    return maximum;
  }

  get minÉrték(): number {
    let minimum: number = Number.MAX_VALUE;
    for (let sorIndex = 0; sorIndex < this.sorokSzáma; sorIndex++) {
      for (let oszlopIndex = 0; oszlopIndex < this.oszlopokSzáma; oszlopIndex++) {
        if (this.#m[sorIndex][oszlopIndex] < minimum) {
          minimum = this.#m[sorIndex][oszlopIndex];
        }
      }
    }
    return minimum;
  }

  constructor(forrásMátrix: string) {
    const adatsorok = fs
      .readFileSync(forrásMátrix, "utf-8")
      .split("\n")
      .map((s) => s.trim());

    // üres adatsorok törlése
    while (adatsorok.at(-1)?.length === 0) adatsorok.pop();

    // Adatsorok feldolgozása
    for (const sor of adatsorok) {
      const aktAdatsor: number[] = [];
      for (const elem of sor.split(" ")) {
        aktAdatsor.push(Number(elem));
      }
      this.#m.push(aktAdatsor);
    }
  }
}
