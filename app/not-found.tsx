import Link from "next/link";

export default function Yok() {
  return (
    <div className="hikaye">
      <div className="hikaye-bas">
        <h1>Bu sayfa yok</h1>
        <p>Aradığınız sayfa taşınmış olabilir. Menü yerinde duruyor.</p>
      </div>
      <Link className="dugme" href="/lezzetler">
        Menü ve fiyatlar
      </Link>
    </div>
  );
}
