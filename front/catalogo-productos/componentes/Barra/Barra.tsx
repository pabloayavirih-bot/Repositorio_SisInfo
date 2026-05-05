import "./Barra.css";

export default function Barra() {
  return (
    <nav className="barra">
      <h2>Mi tienda</h2>

      <div>
        <a href="#">Inicio</a>
        <a href="#">Productos</a>
        <a href="#">Contacto</a>
      </div>
    </nav>
  );
}