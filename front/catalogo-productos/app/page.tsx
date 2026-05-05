import Barra from "../componentes/Barra/Barra";
import TarjetaProducto from "../componentes/TarjetaProducto/TarjetaProducto";

type Producto = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
};

async function obtenerProductos() {
  try {
    const respuesta = await fetch("https://dummyjson.com/products");

    if (!respuesta.ok) {
      throw new Error("Error al obtener productos");
    }

    const datos = await respuesta.json();
    return datos.products.slice(0, 8);
  } catch {
    return [];
  }
}

export default async function Home() {
  const productos: Producto[] = await obtenerProductos();

  return (
    <main>
      <Barra />
      <Barra />

      <section className="contenedor">
        <h1>Catálogo de productos</h1>

        {productos.length === 0 ? (
          <p className="error">No se pudieron cargar los productos.</p>
        ) : (
          <div className="productos">
            {productos.map((producto) => (
              <TarjetaProducto
                key={producto.id}
                imagen={producto.thumbnail}
                nombre={producto.title}
                descripcion={producto.description}
                precio={producto.price}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}