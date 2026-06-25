

interface Reserva {
  numeroReserva: string;
  nombreHuesped: string;
  tipoHabitacion: "simple" | "doble" | "suite";
  fechaIngreso: string;   // formato "YYYY-MM-DD"
  fechaSalida: string;    // formato "YYYY-MM-DD"
  temporada: "alta" | "baja";
  tipoHuesped: "regular" | "vip" | "corporativo";
  serviciosAdicionales: string[];
}

interface ReporteReserva {
  numeroReserva: string;
  nombreHuesped: string;
  tipoHabitacion: string;
  diasEstadia: number;
  costoBase: number;
  costoServicios: number;
  descuento: number;
  costoTotal: number;
}



function calcularDiasEstadia(fechaIngreso: string, fechaSalida: string): number {
  const ingreso = new Date(fechaIngreso);
  const salida = new Date(fechaSalida);
  const diferenciaMilisegundos = salida.getTime() - ingreso.getTime();
  const dias = diferenciaMilisegundos / (24 * 60 * 60 * 1000);
  return dias;
}



function calcularCostoBase(
  tipoHabitacion: string,
  temporada: string,
  dias: number
): number {

  const precios: Record<string, Record<string, number>> = {
    alta: { simple: 120, doble: 180, suite: 350 },
    baja: { simple: 80,  doble: 120, suite: 250 },
  };

  const precioPorNoche = precios[temporada][tipoHabitacion];
  return precioPorNoche * dias;
}



function calcularCostoServicios(servicios: string[], dias: number): number {

  const precioServicios: Record<string, number> = {
    desayuno:       25,
    wifi:           10,
    spa:            50,
    estacionamiento:15,
    lavanderia:     20,
  };

  let total = 0;
  for (const servicio of servicios) {
    const precio = precioServicios[servicio] ?? 0;
    total += precio * dias;
  }
  return total;
}



function calcularDescuento(
  costoBase: number,
  costoServicios: number,
  tipoHuesped: string
): number {
  
  const porcentajes: Record<string, number> = {
    regular:     0,
    vip:        15,
    corporativo:10,
  };

  const subtotal = costoBase + costoServicios;
  const porcentaje = porcentajes[tipoHuesped] ?? 0;
  return subtotal * (porcentaje / 100);
}



function procesarReservas(reservas: Reserva[]): ReporteReserva[] {
  return reservas.map((reserva) => {
    const diasEstadia   = calcularDiasEstadia(reserva.fechaIngreso, reserva.fechaSalida);
    const costoBase     = calcularCostoBase(reserva.tipoHabitacion, reserva.temporada, diasEstadia);
    const costoServicios = calcularCostoServicios(reserva.serviciosAdicionales, diasEstadia);
    const descuento     = calcularDescuento(costoBase, costoServicios, reserva.tipoHuesped);
    const costoTotal    = costoBase + costoServicios - descuento;

    return {
      numeroReserva: reserva.numeroReserva,
      nombreHuesped: reserva.nombreHuesped,
      tipoHabitacion: reserva.tipoHabitacion,
      diasEstadia,
      costoBase,
      costoServicios,
      descuento,
      costoTotal,
    };
  });
}



const reservasHotel: Reserva[] = [
  {
    numeroReserva: "001",
    nombreHuesped: "Ana García",
    tipoHabitacion: "suite",
    fechaIngreso: "2024-07-15",
    fechaSalida: "2024-07-18",
    temporada: "alta",
    tipoHuesped: "vip",
    serviciosAdicionales: ["desayuno", "spa", "wifi"],
  },
  {
    numeroReserva: "002",
    nombreHuesped: "Carlos López",
    tipoHabitacion: "doble",
    fechaIngreso: "2024-09-10",
    fechaSalida: "2024-09-13",
    temporada: "baja",
    tipoHuesped: "corporativo",
    serviciosAdicionales: ["desayuno", "wifi", "estacionamiento"],
  },
  {
    numeroReserva: "003",
    nombreHuesped: "María Rodríguez",
    tipoHabitacion: "simple",
    fechaIngreso: "2024-08-20",
    fechaSalida: "2024-08-22",
    temporada: "alta",
    tipoHuesped: "regular",
    serviciosAdicionales: ["wifi"],
  },
  {
    numeroReserva: "004",
    nombreHuesped: "Juan Pérez",
    tipoHabitacion: "doble",
    fechaIngreso: "2024-06-01",
    fechaSalida: "2024-06-07",
    temporada: "baja",
    tipoHuesped: "vip",
    serviciosAdicionales: ["desayuno", "wifi", "lavanderia", "estacionamiento"],
  },
];



function formatearFecha(fechaStr: string): string {
  const [, mes, dia] = fechaStr.split("-");
  return `${dia}/${mes}`;
}

function generarReporte(reservas: Reserva[]): void {
  const reportes = procesarReservas(reservas);

  console.log("\n=======================================");
  console.log("    REPORTE DE RESERVAS HOTEL");
  console.log("=======================================\n");

  let ingresosTotales = 0;

  // Estadísticas por tipo de habitación
  const stats: Record<string, { cantidad: number; ingresos: number }> = {
    simple: { cantidad: 0, ingresos: 0 },
    doble:  { cantidad: 0, ingresos: 0 },
    suite:  { cantidad: 0, ingresos: 0 },
  };

  reportes.forEach((r, index) => {
    const reserva = reservas[index];

    console.log(`Reserva #${r.numeroReserva}`);
    console.log(`  Huésped:    ${r.nombreHuesped}`);
    console.log(`  Habitación: ${r.tipoHabitacion.charAt(0).toUpperCase() + r.tipoHabitacion.slice(1)}`);
    console.log(`  Estadía:    ${r.diasEstadia} días (${formatearFecha(reserva.fechaIngreso)} - ${formatearFecha(reserva.fechaSalida)})`);
    console.log(`  Temporada:  ${reserva.temporada.charAt(0).toUpperCase() + reserva.temporada.slice(1)}`);
    console.log(`  Tipo:       ${reserva.tipoHuesped.toUpperCase()}`);
    console.log(`  Costo base: $${r.costoBase.toFixed(2)} (${r.diasEstadia} días × $${(r.costoBase / r.diasEstadia).toFixed(2)})`);
    console.log(`  Servicios:  $${r.costoServicios.toFixed(2)} (${reserva.serviciosAdicionales.join(" + ")})`);

    if (r.descuento > 0) {
      const pct = reserva.tipoHuesped === "vip" ? 15 : 10;
      console.log(`  Descuento ${reserva.tipoHuesped.toUpperCase()}: -$${r.descuento.toFixed(2)} (${pct}%)`);
    }

    console.log(`  TOTAL:      $${r.costoTotal.toFixed(2)}`);
    console.log("---------------------------------------");

    ingresosTotales += r.costoTotal;
    stats[r.tipoHabitacion].cantidad++;
    stats[r.tipoHabitacion].ingresos += r.costoTotal;
  });

  console.log(`\nINGRESOS TOTALES:    $${ingresosTotales.toFixed(2)}`);
  console.log(`RESERVAS PROCESADAS: ${reportes.length}`);

  console.log("\n--- Estadísticas por tipo de habitación ---");
  for (const tipo of ["simple", "doble", "suite"]) {
    const s = stats[tipo];
    if (s.cantidad > 0) {
      console.log(`  ${tipo.charAt(0).toUpperCase() + tipo.slice(1).padEnd(6)}: ${s.cantidad} reserva(s) → $${s.ingresos.toFixed(2)}`);
    }
  }


  const totalDias = reportes.reduce((acc, r) => acc + r.diasEstadia, 0);
  const promedioDias = totalDias / reportes.length;
  console.log(`\nPromedio de días de estadía: ${promedioDias.toFixed(1)} días`);

  console.log("\n=======================================\n");
}



generarReporte(reservasHotel);