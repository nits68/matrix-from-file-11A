import MatrixFromFile from "@/app/MatrixFromFile";

export default function MainPage() {
  const mff: MatrixFromFile = new MatrixFromFile("matrix.txt");
  return (
    <div className="font-mono whitespace-pre">
      <p>1. feladat: Beolvasott mátrix:</p>
      <p>{mff.matrixKiíráshoz}</p>

      <p>2. feladat: Oszlopok száma: {mff.oszlopokSzáma}</p>
      <p>3. feladat: Sorok száma: {mff.sorokSzáma}</p>
      <p>4. feladat: Cállák száma: {mff.oszlopokSzáma * mff.sorokSzáma}</p>

      <p>5. feladat: Legnagyobb érték a mátrixban: {mff.maxÉrték}</p>
      <p>6. feladat: Legkisebb érték a mátrixban: {mff.minÉrték}</p>

      <p>7. feladat: Szélső értékek kiemelése:</p>

      {mff.m.map((sor, sorIndex) => (
        <p className="ml-10" key={sorIndex}>{sor.map((érték, oszlopIndex) => {
          let style: string = "text-black mr-2";
          if (érték === mff.maxÉrték) {
            style = "text-red-500 font-bold mr-2";
          }
          if (érték === mff.minÉrték) {
            style = "text-blue-500 font-bold mr-2";
          }
          return (<span className={style} key={oszlopIndex}>{érték}</span>)
        })}</p>
      ))}
    </div>
  );
}
