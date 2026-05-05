import "./TarjetaProducto.css";

type Props = {
  imagen: string;
  nombre: string;
  descripcion: string;
  precio: number;
};

export default function TarjetaProducto(props: Props) {
  return (
    <div className="tarjeta">
      <img src={props.imagen} alt={props.nombre} />

      <h3>{props.nombre}</h3>
      <p>{props.descripcion}</p>
      <strong>${props.precio}</strong>
    </div>
  );
}