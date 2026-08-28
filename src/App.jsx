import React, { useState, useEffect, useMemo, useCallback } from "react";
import { storage } from "./storage";

/* ============================================================
   DATOS — Coste_Estándar.xlsx (limpiado)
   Cada línea: coste de producción por botella para una añada.
   ============================================================ */
const RAW = [{"grupo": "TERROIR WINES", "producto": "FINCA VALDELAYEGUA", "cosecha": 2020, "coste": 2.2407, "total": 2.3975}, {"grupo": "TERROIR WINES", "producto": "FINCA VALDELAYEGUA", "cosecha": 2021, "coste": 2.3058, "total": 2.4672}, {"grupo": "TERROIR WINES", "producto": "FINCA VALDELAYEGUA", "cosecha": 2022, "coste": 2.25, "total": 2.4075}, {"grupo": "TERROIR WINES", "producto": "FINCA VALDELAYEGUA", "cosecha": 2023, "coste": 2.2342, "total": 2.3906}, {"grupo": "TERROIR WINES", "producto": "FINCA VALDELAYEGUA", "cosecha": 2024, "coste": 3.3373, "total": 3.5709}, {"grupo": "TERROIR WINES", "producto": "FINCA VALDELAYEGUA", "cosecha": 2025, "coste": 3.2865, "total": 3.5166}, {"grupo": "TERROIR WINES", "producto": "FINCA LA MINA", "cosecha": 2019, "coste": 3.5319, "total": 3.7791}, {"grupo": "TERROIR WINES", "producto": "FINCA LA MINA", "cosecha": 2020, "coste": 2.9665, "total": 3.1742}, {"grupo": "TERROIR WINES", "producto": "FINCA LA MINA", "cosecha": 2021, "coste": 3.5494, "total": 3.7979}, {"grupo": "TERROIR WINES", "producto": "FINCA LA MINA", "cosecha": 2022, "coste": 4.3512, "total": 4.6558}, {"grupo": "TERROIR WINES", "producto": "FINCA LA MINA", "cosecha": 2023, "coste": 3.9312, "total": 4.2064}, {"grupo": "TERROIR WINES", "producto": "FINCA LA MINA", "cosecha": 2024, "coste": 4.2665, "total": 4.5652}, {"grupo": "TERROIR WINES", "producto": "FINCA LA MINA", "cosecha": 2025, "coste": 4.6366, "total": 4.9612}, {"grupo": "TERROIR WINES", "producto": "FINCA RSV", "cosecha": 2017, "coste": 4.4316, "total": 4.7418}, {"grupo": "TERROIR WINES", "producto": "FINCA RSV", "cosecha": 2019, "coste": 4.4316, "total": 4.7418}, {"grupo": "TERROIR WINES", "producto": "FINCA RSV", "cosecha": 2021, "coste": 4.4316, "total": 4.7418}, {"grupo": "TERROIR WINES", "producto": "FINCA RSV", "cosecha": 2022, "coste": 4.4316, "total": 4.7418}, {"grupo": "TERROIR WINES", "producto": "FINCA RSV", "cosecha": 2023, "coste": 4.0376, "total": 4.3202}, {"grupo": "TERROIR WINES", "producto": "FINCA LOS QUEMADOS", "cosecha": 2024, "coste": 3.6049, "total": 3.8572}, {"grupo": "TERROIR WINES", "producto": "FINCA LOS QUEMADOS", "cosecha": 2025, "coste": 3.6283, "total": 3.8823}, {"grupo": "TERROIR WINES", "producto": "FINCA LA RECORBA", "cosecha": 2025, "coste": 2.2136, "total": 2.3686}, {"grupo": "SIGNATURE WINES", "producto": "ÉLITE", "cosecha": 2021, "coste": 5.1384, "total": 5.4981}, {"grupo": "SIGNATURE WINES", "producto": "ÉLITE", "cosecha": 2022, "coste": 4.7435, "total": 5.0755}, {"grupo": "SIGNATURE WINES", "producto": "ÉLITE", "cosecha": 2023, "coste": 5.2058, "total": 5.5702}, {"grupo": "SIGNATURE WINES", "producto": "ADARO", "cosecha": 2022, "coste": 3.3863, "total": 3.6233}, {"grupo": "SIGNATURE WINES", "producto": "ADARO", "cosecha": 2023, "coste": 4.0491, "total": 4.3325}, {"grupo": "SIGNATURE WINES", "producto": "ADARO", "cosecha": 2024, "coste": 4.2401, "total": 4.5369}, {"grupo": "SIGNATURE WINES", "producto": "ADARO", "cosecha": 2025, "coste": 4.6763, "total": 5.0036}, {"grupo": "SIGNATURE WINES", "producto": "EL CUENTISTA", "cosecha": 2022, "coste": 2.9839, "total": 3.1928}, {"grupo": "SIGNATURE WINES", "producto": "EL CUENTISTA", "cosecha": 2023, "coste": 2.7421, "total": 2.934}, {"grupo": "SIGNATURE WINES", "producto": "LA TRUCHA ARCOÍRIS", "cosecha": 2024, "coste": 4.388, "total": 4.6952}, {"grupo": "SIGNATURE WINES", "producto": "EL MIRÓN", "cosecha": 2024, "coste": 2.0755, "total": 2.2208}, {"grupo": "SIGNATURE WINES", "producto": "EL MIRÓN", "cosecha": 2025, "coste": 2.6874, "total": 2.8755}, {"grupo": "COLLECTION WINES", "producto": "EL BUEN ALFARERO", "cosecha": 2018, "coste": 12.6479, "total": 13.5333}, {"grupo": "COLLECTION WINES", "producto": "EL BUEN ALFARERO", "cosecha": 2020, "coste": 10.7796, "total": 11.5342}, {"grupo": "COLLECTION WINES", "producto": "EL BUEN ALFARERO", "cosecha": 2021, "coste": 16.2054, "total": 17.3398}, {"grupo": "COLLECTION WINES", "producto": "EL BUEN ALFARERO", "cosecha": 2022, "coste": 13.2619, "total": 14.1902}, {"grupo": "COLLECTION WINES", "producto": "EL BUEN ALFARERO", "cosecha": 2023, "coste": 13.4553, "total": 14.3972}, {"grupo": "COLLECTION WINES", "producto": "EL BUEN ALFARERO", "cosecha": 2024, "coste": 13.3429, "total": 14.2769}, {"grupo": "COLLECTION WINES", "producto": "EL BUEN ALFARERO", "cosecha": 2025, "coste": 13.9347, "total": 14.9101}, {"grupo": "COLLECTION WINES", "producto": "EL RETABLO", "cosecha": "I", "coste": 10.8877, "total": 11.6498}, {"grupo": "COLLECTION WINES", "producto": "EL RETABLO", "cosecha": "II", "coste": 11.6837, "total": 12.5016}, {"grupo": "COLLECTION WINES", "producto": "EL RETABLO", "cosecha": "III", "coste": 11.8789, "total": 12.7104}, {"grupo": "COLLECTION WINES", "producto": "EL RETABLO", "cosecha": "IV", "coste": 11.7876, "total": 12.6127}, {"grupo": "COLLECTION WINES", "producto": "EL RETABLO", "cosecha": "V", "coste": 11.2171, "total": 12.0023}, {"grupo": "SALGÜERO", "producto": "SALGÜERO TINTO", "cosecha": 2018, "coste": 3.8925, "total": 4.165}, {"grupo": "SALGÜERO", "producto": "SALGÜERO TINTO", "cosecha": 2019, "coste": 3.4258, "total": 3.6656}, {"grupo": "SALGÜERO", "producto": "SALGÜERO TINTO", "cosecha": 2020, "coste": 2.5782, "total": 2.7587}, {"grupo": "SALGÜERO", "producto": "SALGÜERO TINTO", "cosecha": 2021, "coste": 2.5782, "total": 2.7587}, {"grupo": "SALGÜERO", "producto": "SALGÜERO TINTO", "cosecha": 2022, "coste": 2.7113, "total": 2.9011}, {"grupo": "SALGÜERO", "producto": "SALGÜERO TINTO", "cosecha": 2023, "coste": 3.6809, "total": 3.9386}, {"grupo": "SALGÜERO", "producto": "SALGÜERO TINTO", "cosecha": 2024, "coste": 4.7208, "total": 5.0513}, {"grupo": "SALGÜERO", "producto": "SALGÜERO TINTO", "cosecha": 2025, "coste": 4.5422, "total": 4.8602}, {"grupo": "SALGÜERO", "producto": "SALGÜERO BLANCO", "cosecha": 2021, "coste": 4.7803, "total": 5.1149}, {"grupo": "SALGÜERO", "producto": "SALGÜERO BLANCO", "cosecha": 2022, "coste": 3.5501, "total": 3.7986}, {"grupo": "SALGÜERO", "producto": "SALGÜERO BLANCO", "cosecha": 2023, "coste": 4.2189, "total": 4.5142}, {"grupo": "SALGÜERO", "producto": "SALGÜERO BLANCO", "cosecha": 2024, "coste": 6.4228, "total": 6.8724}, {"grupo": "SALGÜERO", "producto": "SALGÜERO ROSADO", "cosecha": 2020, "coste": 3.828, "total": 4.096}, {"grupo": "SALGÜERO", "producto": "SALGÜERO ROSADO", "cosecha": 2021, "coste": 2.3555, "total": 2.5204}, {"grupo": "SALGÜERO", "producto": "SALGÜERO ROSADO", "cosecha": 2022, "coste": 3.4659, "total": 3.7085}, {"grupo": "SALGÜERO", "producto": "SALGÜERO ROSADO", "cosecha": 2023, "coste": 3.9315, "total": 4.2067}, {"grupo": "SALGÜERO", "producto": "SALGÜERO ROSADO", "cosecha": 2024, "coste": 4.7517, "total": 5.0843}, {"grupo": "SALGÜERO", "producto": "SALGÜERO ROSADO", "cosecha": 2025, "coste": 5.2804, "total": 5.65}, {"grupo": "GAMA JOVEN", "producto": "LÍA", "cosecha": 2024, "coste": 2.3257, "total": 2.4885}, {"grupo": "GAMA JOVEN", "producto": "LÍA", "cosecha": 2025, "coste": 2.3647, "total": 2.5302}, {"grupo": "GAMA JOVEN", "producto": "PRADOREY ORIGEN", "cosecha": 2025, "coste": 2.3252, "total": 2.488}, {"grupo": "GAMA JOVEN", "producto": "PRADOREY GAMA 10 MESES", "cosecha": 2024, "coste": 2.1719, "total": 2.3239}, {"grupo": "GAMA JOVEN", "producto": "PRADOREY GAMA 10 MESES", "cosecha": 2025, "coste": 2.4719, "total": 2.6449}, {"grupo": "GAMA JOVEN", "producto": "PRADOREY 3 MESES", "cosecha": 2025, "coste": 1.9328, "total": 2.0681}];

/* Tarifa oficial USA (USA_PRICE_LIST_2026.pdf) — FOB Edison, New Jersey.
   Precios por caja en USD; no incluyen impuestos ni transporte.
   Válida para cargas hasta el 31/12/2026. */
const TARIFA_USA = {
  "EL RETABLO": { botellasPorCaja: 3, precioPorCaja: 810.0 },
  "EL BUEN ALFARERO": { botellasPorCaja: 1, precioPorCaja: 100.0 },
  "EL CUENTISTA": { botellasPorCaja: 6, precioPorCaja: 60.0 },
  "LA TRUCHA ARCOÍRIS": { botellasPorCaja: 12, precioPorCaja: 86.4 },
  "SALGÜERO TINTO": { botellasPorCaja: 3, precioPorCaja: 78.0 },
  "ÉLITE": { botellasPorCaja: 6, precioPorCaja: 111.0 },
  "ADARO": { botellasPorCaja: 12, precioPorCaja: 138.0 },
  "EL MIRÓN": { botellasPorCaja: 12, precioPorCaja: 86.4 },
  "FINCA LOS QUEMADOS": { botellasPorCaja: 6, precioPorCaja: 42.9 },
  "FINCA VALDELAYEGUA": { botellasPorCaja: 12, precioPorCaja: 101.4 },
  "FINCA LA MINA": { botellasPorCaja: 12, precioPorCaja: 177.0 },
  "FINCA RSV": { botellasPorCaja: 3, precioPorCaja: 105.0 },
};
function precioListaUSA(producto) {
  const e = TARIFA_USA[producto];
  return e ? e.precioPorCaja / e.botellasPorCaja : null;
}

/* Ventas por cliente, acumulado de los últimos 3 años (captura del ERP/BI) +
   rentabilidad (margen %) por cliente y año (RENTABILIDAD_POR_CLIENTE.xlsx).
   Lista parcial de volumen — se puede ampliar cuando se pase el resto.
   Importes en € (moneda de gestión). Los años sin margen registrado se omiten. */
const CLIENTES_HISTORICO = [
  { nombre: "CITY MOONLIGHT WINE & LIQUORS", total3a: 208071.75, margenes: [{ anio: 2024, margen: 0.7321 }, { anio: 2025, margen: 0.665 }, { anio: 2026, margen: 0.6303 }] },
  { nombre: "Consortium Wine & Spirits", total3a: 132173.0, margenes: [{ anio: 2024, margen: 0.7024 }, { anio: 2025, margen: 0.7142 }, { anio: 2026, margen: 0.678 }] },
  { nombre: "Purveyors of Wine", total3a: 49931.09, margenes: [{ anio: 2024, margen: 0.6589 }, { anio: 2025, margen: 0.5926 }, { anio: 2026, margen: 0.5452 }] },
  { nombre: "Vini di Terra Distribution", total3a: 44904.82, margenes: [{ anio: 2025, margen: 0.6377 }, { anio: 2026, margen: 0.6478 }] },
  { nombre: "SAVANNAH DISTRIBUTING", total3a: 22224.95, margenes: [{ anio: 2024, margen: 0.6301 }, { anio: 2025, margen: 0.6051 }, { anio: 2026, margen: 0.54 }] },
  { nombre: "M&J Wines", total3a: 20034.18, margenes: [{ anio: 2024, margen: 0.6466 }, { anio: 2025, margen: 0.6584 }, { anio: 2026, margen: 0.3912 }] },
  { nombre: "Global Select Wines", total3a: 18187.97, margenes: [{ anio: 2024, margen: 0.6474 }] },
  { nombre: "Ruby Fine Wines & Ciders", total3a: 16510.76, margenes: [{ anio: 2025, margen: 0.5962 }, { anio: 2026, margen: 0.3962 }] },
  { nombre: "Cornerstone Wine & Spirits LLC", total3a: 15726.13, margenes: [{ anio: 2024, margen: 0.534 }, { anio: 2025, margen: 0.4817 }] },
  { nombre: "ALTAIR IMPORTS", total3a: 14223.05, margenes: [{ anio: 2024, margen: 0.6001 }, { anio: 2025, margen: 0.6867 }, { anio: 2026, margen: 0.504 }] },
  { nombre: "Sabrina Bottling Group, Inc.", total3a: 13202.6, margenes: [{ anio: 2024, margen: 0.7073 }] },
  { nombre: "International Wine & Spirits", total3a: 11812.76, margenes: [{ anio: 2024, margen: 0.6797 }, { anio: 2025, margen: 0.6307 }, { anio: 2026, margen: 0.5654 }] },
  { nombre: "FINE TERROIR SELECTIONS", total3a: 11798.92, margenes: [{ anio: 2024, margen: 0.5565 }, { anio: 2025, margen: 0.5775 }] },
  { nombre: "Southern Glazers – RI - Fradin", total3a: 11751.44, margenes: [{ anio: 2024, margen: 0.5767 }, { anio: 2025, margen: 0.622 }, { anio: 2026, margen: 0.4254 }] },
  { nombre: "SERTORIUS WINE IMPORTERS, INC", total3a: 11719.0, margenes: [{ anio: 2024, margen: 0.6645 }, { anio: 2025, margen: 0.6022 }] },
  { nombre: "NORTHSTAR DISTRIBUTION", total3a: 10627.32, margenes: [{ anio: 2024, margen: 0.5543 }] },
  { nombre: "PLCB 4 - Pittsburgh", total3a: 10372.32, margenes: [{ anio: 2026, margen: 0.5569 }] },
  { nombre: "Calmont Beverage", total3a: 9200.28, margenes: [{ anio: 2024, margen: 0.6607 }] },
  { nombre: "Bock Wine & Spirits", total3a: 9126.51, margenes: [{ anio: 2024, margen: 0.6584 }, { anio: 2025, margen: 0.2603 }] },
  { nombre: "GRAPES & GRAIN DISTRIBUTION", total3a: 8377.6, margenes: [{ anio: 2025, margen: 0.6131 }] },
  { nombre: "Lipman Brothers, Inc", total3a: 8116.5, margenes: [{ anio: 2024, margen: 0.6807 }, { anio: 2025, margen: 0.624 }, { anio: 2026, margen: 0.5377 }] },
  { nombre: "Select Beverage Co.", total3a: 2909.05, margenes: [{ anio: 2024, margen: 0.6399 }] },
  { nombre: "Nooney Companies", total3a: 2779.48, margenes: [{ anio: 2026, margen: 0.49 }] },
  { nombre: "Spectrum Wine Auctions", total3a: 2614.46, margenes: [{ anio: 2026, margen: 0.7903 }] },
  { nombre: "UTAH DEPARTMENT OF ALCOHOLIC BEVERAGE SERVICES (UDABS)", total3a: 2363.68, margenes: [{ anio: 2024, margen: 0.7538 }, { anio: 2025, margen: 0.7634 }, { anio: 2026, margen: 0.7254 }] },
  { nombre: "Harvest Market", total3a: 1093.86, margenes: [{ anio: 2025, margen: 0.7434 }, { anio: 2026, margen: 0.544 }] },
  { nombre: "Kuumbwa Jazz Society", total3a: 913.92, margenes: [{ anio: 2025, margen: 0.6585 }, { anio: 2026, margen: 0.6612 }] },
  { nombre: "Gabriella Café", total3a: 678.19, margenes: [{ anio: 2025, margen: 0.7024 }, { anio: 2026, margen: 0.5264 }] },
  { nombre: "Iberia Restaurant", total3a: 632.48, margenes: [{ anio: 2025, margen: 0.6782 }, { anio: 2026, margen: 0.8143 }] },
  { nombre: "The Haute Enchilada", total3a: 599.76, margenes: [{ anio: 2026, margen: 0.5502 }] },
  { nombre: "Irvine Ranch Market - Costa Mesa", total3a: 555.5, margenes: [{ anio: 2026, margen: 0.7704 }] },
  { nombre: "Pleasure Point Wine & Spirits", total3a: 426.98, margenes: [{ anio: 2026, margen: 0.5816 }] },
  { nombre: "Scotts Valley Market", total3a: 410.04, margenes: [{ anio: 2026, margen: 0.7911 }] },
  { nombre: "Farmstead Cheeses & Wines - Oak", total3a: 363.76, margenes: [{ anio: 2026, margen: 0.6879 }] },
  { nombre: "AJ'S Fuel & Food Mart", total3a: 357.0, margenes: [{ anio: 2026, margen: 0.5967 }] },
  // Sin dato de volumen todavía, pero con rentabilidad registrada:
  { nombre: "ATLANTA IMPROVEMENT COMPANY", total3a: null, margenes: [{ anio: 2024, margen: 0.7069 }] },
].map((c) => ({
  ...c,
  mediaAnual: c.total3a != null ? c.total3a / 3 : null,
  margenMedio: c.margenes && c.margenes.length ? c.margenes.reduce((s, m) => s + m.margen, 0) / c.margenes.length : null,
})).sort((a, b) => a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" }));

const CLIENTES_BASE = CLIENTES_HISTORICO;

/* Fusiona los clientes del histórico con los añadidos a mano desde la app. */
function mergeClientes(base, extra) {
  const extras = Object.values(extra || {}).map((c) => ({
    ...c,
    mediaAnual: c.mediaAnual != null && c.mediaAnual !== "" ? Number(c.mediaAnual) : null,
    margenMedio: c.margenMedio != null && c.margenMedio !== "" ? Number(c.margenMedio) : null,
    margenes: [],
    extra: true,
  }));
  return [...base, ...extras].sort((a, b) => a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" }));
}

function buscarCliente(nombre, lista) {
  const q = (nombre || "").trim().toLowerCase();
  if (!q) return null;
  return (lista || CLIENTES_HISTORICO).find((c) => c.nombre.toLowerCase() === q) || null;
}

/* Depletion Allowance — apoyo máximo por caja que se puede dar en operaciones
   especiales de volumen (USA), según tramo de cajas del pedido. En USD.
   Tabla completa (Collection / Signature / Terroir wines). Vinos sin fila en
   la tabla no tienen depletion allowance definido. */
const DEPLETION_ALLOWANCE = {
  "EL RETABLO": { 2: 63.9, 3: 127.8 },
  "EL BUEN ALFARERO": { 3: 10.65, 5: 21.3 },
  "EL CUENTISTA": { 3: 7.69, 5: 15.35 },
  "LA TRUCHA ARCOÍRIS": { 2: 12.75, 3: 25.55 },
  "SALGÜERO TINTO": { 2: 6.38, 3: 12.77 },
  "ÉLITE": { 3: 12.8, 5: 25.58 },
  "ADARO": { 2: 15.5, 3: 30.65 },
  "EL MIRÓN": { 2: 12.75, 3: 25.55 },
  "FINCA LOS QUEMADOS": { 3: 7.65, 5: 11.5 },
  "FINCA VALDELAYEGUA": { 3: 15, 15: 23 },
  "FINCA LA MINA": { 2: 20.45, 3: 40.9 },
  "FINCA RSV": { 2: 25.56, 3: 51.12 },
};
function tramoDepletionAplicable(tabla, cajas) {
  if (!tabla) return null;
  const tramos = Object.keys(tabla).map(Number).sort((a, b) => a - b);
  let aplicable = null;
  for (const t of tramos) {
    if (cajas >= t) aplicable = t;
  }
  return aplicable != null ? { tramo: aplicable, maxPorCaja: tabla[aplicable] } : null;
}

/* Impacto combinado: mezcla la facturación anual media del cliente (a su margen
   histórico) con esta promoción, y mide cuánto baja (o sube) la rentabilidad
   media anual resultante. Una promoción pequeña apenas mueve la aguja aunque
   tenga mal margen; una promoción grande con mal margen sí la mueve mucho. */
function calcularImpactoCliente(clienteInfo, ingresoPromoEUR, margenPromo) {
  if (!clienteInfo || clienteInfo.mediaAnual == null || clienteInfo.margenMedio == null) return null;
  if (!(ingresoPromoEUR > 0) || margenPromo == null) return null;
  const pesoPromo = ingresoPromoEUR / (clienteInfo.mediaAnual + ingresoPromoEUR);
  const margenBlend = pesoPromo * margenPromo + (1 - pesoPromo) * clienteInfo.margenMedio;
  const impactoPuntos = clienteInfo.margenMedio - margenBlend; // positivo = empeora
  return { pesoPromo, margenBlend, impactoPuntos, alerta: impactoPuntos > UMBRAL_IMPACTO_CLIENTE };
}

const MARGENES_REF = [0.5, 0.6, 0.7, 0.8];
const MARGEN_SUGERIDO_DEFECTO = 0.6;

/* Vinos de alta rotación: menor estancia en bodega, se orientan a volumen/retail
   y admiten un margen algo menor a cambio de esa rotación. El resto son vinos
   de guarda (o de producción más limitada) y deben mantener un margen alto. */
const ALTA_ROTACION = ["LÍA", "PRADOREY ORIGEN", "PRADOREY GAMA 10 MESES", "PRADOREY 3 MESES"];
const MARGEN_ALTA_ROTACION = 0.48; // orientativo 45–50%
const MARGEN_GUARDA = 0.7; // orientativo 70% o más
const MARGEN_MINIMO_ALTA_ROTACION = 0.45; // suelo — por debajo, avisar
const MARGEN_MINIMO_GUARDA = 0.7; // suelo — por debajo, avisar

/* Overrides puntuales de margen sugerido/mínimo por vino concreto, al margen
   de la clasificación general alta rotación / guarda. */
const MARGEN_SUGERIDO_OVERRIDE = {
  "EL MIRÓN": 0.5,
  "LA TRUCHA ARCOÍRIS": 0.5,
  "FINCA LOS QUEMADOS": 0.5,
  "FINCA VALDELAYEGUA": 0.5,
  "FINCA LA RECORBA": 0.5,
  "EL CUENTISTA": 0.6,
  "ADARO": 0.6,
  "FINCA LA MINA": 0.6,
};
const MARGEN_MINIMO_OVERRIDE = {
  "EL MIRÓN": 0.5,
  "LA TRUCHA ARCOÍRIS": 0.5,
  "FINCA LOS QUEMADOS": 0.5,
  "FINCA VALDELAYEGUA": 0.5,
  "FINCA LA RECORBA": 0.5,
  "EL CUENTISTA": 0.6,
  "ADARO": 0.6,
  "FINCA LA MINA": 0.6,
};

/* Umbral de aviso: si esta promoción, combinada con la facturación anual media
   del cliente a su margen histórico, hace bajar su rentabilidad media anual
   más de este número de puntos, se marca como impacto significativo. */
const UMBRAL_IMPACTO_CLIENTE = 0.02; // 2 puntos porcentuales
function esAltaRotacion(producto) {
  return ALTA_ROTACION.includes(producto);
}
function margenSugeridoProducto(producto) {
  if (MARGEN_SUGERIDO_OVERRIDE[producto] != null) return MARGEN_SUGERIDO_OVERRIDE[producto];
  return esAltaRotacion(producto) ? MARGEN_ALTA_ROTACION : MARGEN_GUARDA;
}
function margenMinimoProducto(producto) {
  if (MARGEN_MINIMO_OVERRIDE[producto] != null) return MARGEN_MINIMO_OVERRIDE[producto];
  return esAltaRotacion(producto) ? MARGEN_MINIMO_ALTA_ROTACION : MARGEN_MINIMO_GUARDA;
}

/* Añadas que se están vendiendo ahora mismo — se usan solo la primera vez;
   en cuanto el usuario cambia una añada desde la app, esa elección se
   memoriza y ya prevalece sobre este valor por defecto. */
const ANADAS_POR_DEFECTO = {
  "FINCA VALDELAYEGUA": 2022,
  "FINCA LA MINA": 2020,
  "FINCA RSV": 2017,
  "FINCA LOS QUEMADOS": 2024,
  "FINCA LA RECORBA": 2025,
  "ÉLITE": 2022,
  "ADARO": 2023,
  "EL CUENTISTA": 2023,
  "LA TRUCHA ARCOÍRIS": 2024,
  "EL BUEN ALFARERO": 2018,
  "EL RETABLO": "IV",
  "SALGÜERO TINTO": 2018,
  "SALGÜERO BLANCO": 2021,
  "SALGÜERO ROSADO": 2020,
  "EL MIRÓN": 2024,
};

/* Botellas por caja según producto. Lo que no aparece aquí usa 6 por defecto. */
const BOTELLAS_POR_CAJA_POR_PRODUCTO = {
  "FINCA VALDELAYEGUA": 12,
  "FINCA LA MINA": 12,
  "ADARO": 12,
  "LA TRUCHA ARCOÍRIS": 12,
  "EL MIRÓN": 12,
  "SALGÜERO TINTO": 3,
  "SALGÜERO BLANCO": 3,
  "SALGÜERO ROSADO": 3,
  "FINCA RSV": 3,
  "EL RETABLO": 3,
  "EL BUEN ALFARERO": 1,
};
function botellasPorCajaDe(producto) {
  return BOTELLAS_POR_CAJA_POR_PRODUCTO[producto] ?? 6;
}

/* Agrupar por producto, preservando el orden del Excel */
function buildCatalog(raw) {
  const map = new Map();
  raw.forEach((r) => {
    if (!map.has(r.producto)) {
      map.set(r.producto, { producto: r.producto, grupo: r.grupo, anadas: [] });
    }
    map.get(r.producto).anadas.push({ cosecha: r.cosecha, coste: r.coste, total: r.total });
  });
  return Array.from(map.values());
}

const CATALOGO_BASE = buildCatalog(RAW);
const GRUPOS = Array.from(new Set(CATALOGO_BASE.map((p) => p.grupo)));

/* Fusiona el catálogo base (del Excel) con añadas añadidas a mano desde la
   app (costesExtra: producto -> [{cosecha, coste, total}]). Si una añada
   extra coincide con una del Excel, la extra gana (permite corregir un dato). */
function mergeCatalogo(base, extra) {
  return base.map((p) => {
    const extraAnadas = (extra[p.producto] || []).map((a) => ({ ...a, extra: true }));
    if (extraAnadas.length === 0) return p;
    const cosechasExtra = new Set(extraAnadas.map((a) => String(a.cosecha)));
    const anadasBase = p.anadas.filter((a) => !cosechasExtra.has(String(a.cosecha)));
    return { ...p, anadas: [...anadasBase, ...extraAnadas] };
  });
}

function precioSugerido(total, margen) {
  return total / (1 - margen);
}
function euro(n) {
  if (n === null || n === undefined || Number.isNaN(n)) return "—";
  return n.toLocaleString("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function money(n, currency) {
  if (n === null || n === undefined || Number.isNaN(n)) return "—";
  return n.toLocaleString("es-ES", { style: "currency", currency: currency || "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function pct(n) {
  if (n === null || n === undefined || Number.isNaN(n)) return "—";
  return (n * 100).toLocaleString("es-ES", { maximumFractionDigits: 1 }) + "%";
}
function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

/* Color de la barra de margen: de vinagre (bajo/negativo) a vino profundo (alto) */
function colorMargen(m) {
  if (m === null || m === undefined || Number.isNaN(m)) return "#C9BFA8";
  if (m < 0) return "#8A8A8A";
  if (m < 0.35) return "#C9A15A";
  if (m < 0.55) return "#A6493B";
  return "#6E1423";
}

/* ============================================================
   COMPONENTE PRINCIPAL
   ============================================================ */
export default function App() {
  const [tab, setTab] = useState("promo");
  const [ready, setReady] = useState(false);
  const [storageOk, setStorageOk] = useState(true);

  const [activeVintage, setActiveVintage] = useState({}); // producto -> cosecha
  const [costesExtra, setCostesExtraState] = useState({}); // producto -> [{cosecha, coste, total}] añadidas a mano
  const [margenesMinimos, setMargenesMinimosState] = useState({}); // producto -> margen mínimo (aviso)
  const [depletionOverrides, setDepletionOverridesState] = useState({}); // cliente -> producto -> {tramo: importe}
  const [clientesExtra, setClientesExtraState] = useState({}); // nombre -> {nombre, mediaAnual, margenMedio}
  const [facturacionClientes, setFacturacionClientesState] = useState({}); // nombre -> [{anio, total}]
  const [preciosCliente, setPreciosClienteState] = useState({}); // cliente -> producto -> moneda -> precio/botella
  const [lines, setLines] = useState([]); // lineas de la promo actual
  const [cliente, setCliente] = useState("");
  const [nota, setNota] = useState("");
  const [margenBase, setMargenBase] = useState(MARGEN_SUGERIDO_DEFECTO);
  const [margenAuto, setMargenAuto] = useState(true); // usa el margen recomendado por vino (guarda/alta rotación)
  const [saved, setSaved] = useState([]); // [{key, data}]
  const [openProduct, setOpenProduct] = useState(null); // producto abierto en Costes
  const [pickerFor, setPickerFor] = useState(null); // null | 'new' -> mostrar selector múltiple de vinos
  const [pickSel, setPickSel] = useState({}); // producto -> { cajas }
  const [toast, setToast] = useState(null);
  const BOTELLAS_POR_CAJA_DEFECTO = 6;

  const [origen, setOrigenState] = useState("usa"); // 'usa' | 'bodega' — por defecto, almacén USA
  const [tipoCambio, setTipoCambioState] = useState(1.08); // EUR -> USD
  const [gastoLogisticaCaja, setGastoLogisticaCajaState] = useState(18); // € por caja, solo USA
  const [usarIneficiencia, setUsarIneficienciaState] = useState(true); // coste + % ineficiencia, para tarifas
  const [inefPct, setInefPctState] = useState(7); // % de ineficiencia de producción, editable
  const INEF_PCT_DEFECTO = 7;
  const [usarDepletionMax, setUsarDepletionMaxState] = useState(false); // aplica el DA máximo automáticamente
  const [ocmRecuperacion, setOcmRecuperacionState] = useState(0.5); // % del apoyo a cuentas que se recupera vía subvención OCM

  const OCM_RECUPERACION_DEFECTO = 0.5;

  const TASA_DEFECTO = 1.08;
  const GASTO_LOGISTICA_DEFECTO = 18;

  const flash = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }, []);

  /* --- Carga inicial desde almacenamiento persistente --- */
  useEffect(() => {
    (async () => {
      let av = {};
      try {
        const r = await storage.get("active-vintages", false);
        if (r && r.value) av = JSON.parse(r.value);
      } catch (e) {
        /* clave inexistente la primera vez: usamos defecto */
      }
      const merged = {};
      CATALOGO_BASE.forEach((p) => {
        const defecto = ANADAS_POR_DEFECTO[p.producto] ?? p.anadas[p.anadas.length - 1].cosecha;
        merged[p.producto] = av[p.producto] ?? defecto;
      });
      setActiveVintage(merged);

      try {
        const rc = await storage.get("costes-extra", false);
        if (rc && rc.value) setCostesExtraState(JSON.parse(rc.value));
      } catch (e) {}

      try {
        const rm = await storage.get("margenes-minimos", false);
        if (rm && rm.value) setMargenesMinimosState(JSON.parse(rm.value));
      } catch (e) {}

      try {
        const rdo = await storage.get("depletion-overrides", false);
        if (rdo && rdo.value) setDepletionOverridesState(JSON.parse(rdo.value));
      } catch (e) {}

      try {
        const rce = await storage.get("clientes-extra", false);
        if (rce && rce.value) setClientesExtraState(JSON.parse(rce.value));
      } catch (e) {}

      try {
        const rfc = await storage.get("facturacion-clientes", false);
        if (rfc && rfc.value) setFacturacionClientesState(JSON.parse(rfc.value));
      } catch (e) {}

      try {
        const rpc = await storage.get("precios-cliente", false);
        if (rpc && rpc.value) setPreciosClienteState(JSON.parse(rpc.value));
      } catch (e) {}

      try {
        const ro = await storage.get("promo-origen", false);
        if (ro && ro.value) setOrigenState(ro.value);
      } catch (e) {}
      try {
        const rt = await storage.get("tipo-cambio-eur-usd", false);
        if (rt && rt.value) setTipoCambioState(Number(rt.value) || TASA_DEFECTO);
      } catch (e) {}
      try {
        const rg = await storage.get("gasto-logistica-caja-eur", false);
        if (rg && rg.value) setGastoLogisticaCajaState(Number(rg.value) ?? GASTO_LOGISTICA_DEFECTO);
      } catch (e) {}
      try {
        const ri = await storage.get("usar-ineficiencia", false);
        if (ri && ri.value) setUsarIneficienciaState(ri.value === "true");
      } catch (e) {}
      try {
        const rip = await storage.get("inef-pct", false);
        if (rip && rip.value) setInefPctState(Number(rip.value) ?? INEF_PCT_DEFECTO);
      } catch (e) {}
      try {
        const rd = await storage.get("usar-depletion-max", false);
        if (rd && rd.value) setUsarDepletionMaxState(rd.value === "true");
      } catch (e) {}
      try {
        const ro = await storage.get("ocm-recuperacion-pct", false);
        if (ro && ro.value) setOcmRecuperacionState(Number(ro.value) ?? OCM_RECUPERACION_DEFECTO);
      } catch (e) {}

      try {
        const list = await storage.list("promo:", false);
        const keys = (list && list.keys) || [];
        const items = [];
        for (const k of keys) {
          try {
            const rec = await storage.get(k, false);
            if (rec && rec.value) items.push({ key: k, data: JSON.parse(rec.value) });
          } catch (e) {}
        }
        items.sort((a, b) => (b.data.fecha || "").localeCompare(a.data.fecha || ""));
        setSaved(items);
      } catch (e) {
        setStorageOk(false);
      }
      setReady(true);
    })();
  }, []);

  const persistActiveVintage = useCallback(async (next) => {
    setActiveVintage(next);
    try {
      const r = await storage.set("active-vintages", JSON.stringify(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }, []);

  function setVintageFor(producto, cosecha) {
    const next = { ...activeVintage, [producto]: cosecha };
    persistActiveVintage(next);
    flash(`${producto}: añada activa → ${cosecha}`);
  }

  const catalogo = useMemo(() => mergeCatalogo(CATALOGO_BASE, costesExtra), [costesExtra]);

  async function persistCostesExtra(next) {
    try {
      const r = await storage.set("costes-extra", JSON.stringify(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function addAnada(producto, cosecha, coste, total) {
    const otras = (costesExtra[producto] || []).filter((a) => String(a.cosecha) !== String(cosecha));
    const next = { ...costesExtra, [producto]: [...otras, { cosecha, coste, total }] };
    setCostesExtraState(next);
    persistCostesExtra(next);
    flash(`${producto}: añada ${cosecha} guardada`);
  }
  function removeAnada(producto, cosecha) {
    const next = { ...costesExtra, [producto]: (costesExtra[producto] || []).filter((a) => String(a.cosecha) !== String(cosecha)) };
    setCostesExtraState(next);
    persistCostesExtra(next);
    flash(`${producto}: añada ${cosecha} eliminada`);
  }

  async function persistMargenesMinimos(next) {
    try {
      const r = await storage.set("margenes-minimos", JSON.stringify(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function setMargenMinimoDe(producto, valor) {
    const next = { ...margenesMinimos, [producto]: valor };
    setMargenesMinimosState(next);
    persistMargenesMinimos(next);
  }
  function margenMinimoEfectivo(producto) {
    const custom = margenesMinimos[producto];
    return custom != null && custom !== "" ? Number(custom) : margenMinimoProducto(producto);
  }

  /* --- Depletion Allowance personalizado por cliente --- */
  function tablaDepletionEfectiva(producto, clienteNombre) {
    const key = (clienteNombre || "").trim();
    const custom = key ? depletionOverrides[key]?.[producto] : null;
    if (custom && Object.keys(custom).length > 0) return custom;
    return DEPLETION_ALLOWANCE[producto] || null;
  }
  function tieneDepletionPersonalizado(producto, clienteNombre) {
    const key = (clienteNombre || "").trim();
    const custom = key ? depletionOverrides[key]?.[producto] : null;
    return !!(custom && Object.keys(custom).length > 0);
  }
  function depletionEfectivoParaLinea(producto, cajas, clienteNombre) {
    return tramoDepletionAplicable(tablaDepletionEfectiva(producto, clienteNombre), cajas);
  }
  async function persistDepletionOverrides(next) {
    try {
      const r = await storage.set("depletion-overrides", JSON.stringify(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function setDepletionOverridePara(clienteNombre, producto, tabla) {
    const key = (clienteNombre || "").trim();
    if (!key) return;
    const next = { ...depletionOverrides, [key]: { ...(depletionOverrides[key] || {}), [producto]: tabla } };
    setDepletionOverridesState(next);
    persistDepletionOverrides(next);
    flash(`Depletion Allowance de ${producto} personalizado para ${key}`);
  }
  function quitarDepletionOverride(clienteNombre, producto) {
    const key = (clienteNombre || "").trim();
    if (!key || !depletionOverrides[key]) return;
    const clienteMap = { ...depletionOverrides[key] };
    delete clienteMap[producto];
    const next = { ...depletionOverrides, [key]: clienteMap };
    setDepletionOverridesState(next);
    persistDepletionOverrides(next);
    flash(`${producto}: vuelve al Depletion Allowance general para ${key}`);
  }

  /* --- Clientes añadidos a mano desde la app --- */
  const clientes = useMemo(() => {
    const merged = mergeClientes(CLIENTES_BASE, clientesExtra);
    return merged.map((c) => {
      const entradas = (facturacionClientes[c.nombre] || []).slice().sort((a, b) => Number(b.anio) - Number(a.anio));
      if (entradas.length === 0) {
        return { ...c, facturacionAnual: [] };
      }
      const ultimas3 = entradas.slice(0, 3);
      const mediaReal = ultimas3.reduce((s, f) => s + Number(f.total), 0) / ultimas3.length;
      return { ...c, facturacionAnual: entradas, mediaAnual: mediaReal, mediaAnualReal: true };
    });
  }, [clientesExtra, facturacionClientes]);

  async function persistClientesExtra(next) {
    try {
      const r = await storage.set("clientes-extra", JSON.stringify(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function addClienteExtra(nombre, mediaAnual, margenMedio) {
    const key = (nombre || "").trim();
    if (!key) return;
    if (clientes.some((c) => c.nombre.toLowerCase() === key.toLowerCase())) {
      flash("Ese cliente ya existe en la lista");
      return;
    }
    const next = { ...clientesExtra, [key]: { nombre: key, mediaAnual: mediaAnual || null, margenMedio: margenMedio || null } };
    setClientesExtraState(next);
    persistClientesExtra(next);
    flash(`Cliente "${key}" añadido`);
  }
  function removeClienteExtra(nombre) {
    const key = (nombre || "").trim();
    const next = { ...clientesExtra };
    delete next[key];
    setClientesExtraState(next);
    persistClientesExtra(next);
    flash(`Cliente "${key}" eliminado`);
  }

  async function persistFacturacionClientes(next) {
    try {
      const r = await storage.set("facturacion-clientes", JSON.stringify(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function setFacturacionCliente(nombre, entradas) {
    const key = (nombre || "").trim();
    if (!key) return;
    const next = { ...facturacionClientes, [key]: entradas };
    setFacturacionClientesState(next);
    persistFacturacionClientes(next);
    flash(`Facturación de ${key} actualizada`);
  }

  /* --- Precio memorizado por cliente y vino (por moneda, USD/EUR) --- */
  function precioMemorizado(clienteNombre, producto, monedaActual) {
    const key = (clienteNombre || "").trim();
    if (!key) return null;
    const v = preciosCliente[key]?.[producto]?.[monedaActual];
    return v != null ? Number(v) : null;
  }
  async function persistPreciosCliente(next) {
    try {
      const r = await storage.set("precios-cliente", JSON.stringify(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function guardarPrecioCliente(clienteNombre, producto, monedaActual, precio) {
    const key = (clienteNombre || "").trim();
    if (!key) return;
    const next = {
      ...preciosCliente,
      [key]: {
        ...(preciosCliente[key] || {}),
        [producto]: { ...(preciosCliente[key]?.[producto] || {}), [monedaActual]: precio },
      },
    };
    setPreciosClienteState(next);
    persistPreciosCliente(next);
    flash(`Precio de ${producto} memorizado para ${key}`);
  }
  function quitarPrecioCliente(clienteNombre, producto, monedaActual) {
    const key = (clienteNombre || "").trim();
    if (!key || !preciosCliente[key]?.[producto]) return;
    const productoMap = { ...preciosCliente[key][producto] };
    delete productoMap[monedaActual];
    const next = { ...preciosCliente, [key]: { ...preciosCliente[key], [producto]: productoMap } };
    setPreciosClienteState(next);
    persistPreciosCliente(next);
    flash(`Precio memorizado de ${producto} eliminado para ${key}`);
  }

  function getAnada(producto, cosecha) {
    const p = catalogo.find((x) => x.producto === producto);
    if (!p) return null;
    return p.anadas.find((a) => String(a.cosecha) === String(cosecha)) || null;
  }

  /* --- Origen de la promoción: EXW Bodega (€) o Almacén USA · New Jersey ($) --- */
  const moneda = origen === "usa" ? "USD" : "EUR";

  function costeProduccion(anada) {
    if (!anada || anada.coste == null) return null;
    if (!usarIneficiencia) return anada.coste;
    return Math.round(anada.coste * (1 + (Number(inefPct) || 0) / 100) * 10000) / 10000;
  }

  function costeEnMoneda(anada, botellasPorCaja, origenForzado) {
    const o = origenForzado || origen;
    const base = costeProduccion(anada);
    if (base == null) return null;
    if (o === "usa") {
      const logisticaPorBotella = gastoLogisticaCaja / (Number(botellasPorCaja) || 1);
      return (base + logisticaPorBotella) * tipoCambio;
    }
    return base;
  }
  function botellasPorCajaEfectivo(producto) {
    const base = botellasPorCajaDe(producto);
    return origen === "bodega" && base === 12 ? 6 : base;
  }

  async function persistOrigen(next) {
    try {
      const r = await storage.set("promo-origen", next, false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  async function persistTipoCambio(next) {
    try {
      const r = await storage.set("tipo-cambio-eur-usd", String(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function setTipoCambio(v) {
    setTipoCambioState(v);
    persistTipoCambio(v);
  }
  async function persistGastoLogistica(next) {
    try {
      const r = await storage.set("gasto-logistica-caja-eur", String(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function setGastoLogisticaCaja(v) {
    setGastoLogisticaCajaState(v);
    persistGastoLogistica(v);
  }
  async function persistUsarIneficiencia(next) {
    try {
      const r = await storage.set("usar-ineficiencia", String(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function setUsarIneficiencia(v) {
    setUsarIneficienciaState(v);
    persistUsarIneficiencia(v);
  }
  async function persistInefPct(next) {
    try {
      const r = await storage.set("inef-pct", String(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function setInefPct(v) {
    setInefPctState(v);
    persistInefPct(v);
  }
  async function persistUsarDepletionMax(next) {
    try {
      const r = await storage.set("usar-depletion-max", String(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function setUsarDepletionMax(v) {
    setUsarDepletionMaxState(v);
    persistUsarDepletionMax(v);
    if (v) {
      setLines((ls) =>
        ls.map((l) => {
          if (origen !== "usa") return l;
          const cajas = Number(l.cajas) || 0;
          const botellasPorCaja = Number(l.botellasPorCaja) || BOTELLAS_POR_CAJA_DEFECTO;
          const d = depletionEfectivoParaLinea(l.producto, cajas, cliente);
          if (!d) return l;
          return { ...l, apoyoUnit: Math.round((d.maxPorCaja / botellasPorCaja) * 100) / 100 };
        })
      );
      flash("Depletion Allowance máximo aplicado donde existe tabla para ese vino");
    } else {
      flash("A partir de ahora, el apoyo se rellena a mano");
    }
  }
  async function persistOcmRecuperacion(next) {
    try {
      const r = await storage.set("ocm-recuperacion-pct", String(next), false);
      if (!r) setStorageOk(false);
    } catch (e) {
      setStorageOk(false);
    }
  }
  function setOcmRecuperacion(v) {
    setOcmRecuperacionState(v);
    persistOcmRecuperacion(v);
  }

  function cambiarOrigen(nuevo) {
    if (nuevo === origen) return;
    setOrigenState(nuevo);
    persistOrigen(nuevo);
    setLines((ls) =>
      ls.map((l) => {
        const anada = getAnada(l.producto, l.cosecha);
        const baseBotellas = botellasPorCajaDe(l.producto);
        const nuevasBotellas = nuevo === "bodega" && baseBotellas === 12 ? 6 : baseBotellas;
        const listaUSA = nuevo === "usa" ? precioListaUSA(l.producto) : null;
        let nuevoPrecio = l.precioUnit;
        if (listaUSA != null) {
          nuevoPrecio = Math.round(listaUSA * 100) / 100;
        } else if (anada && anada.coste != null) {
          const costeNuevo = costeEnMoneda(anada, nuevasBotellas, nuevo);
          nuevoPrecio = costeNuevo != null ? Math.round(precioSugerido(costeNuevo, margenBase) * 100) / 100 : nuevoPrecio;
        }
        return { ...l, botellasPorCaja: nuevasBotellas, precioUnit: nuevoPrecio };
      })
    );
    flash(
      nuevo === "usa"
        ? "Promoción en USD (almacén USA) — precios de tarifa aplicados donde existen"
        : "Promoción en EUR (EXW bodega) — cajas de 12 pasan a cajas de 6, precios recalculados"
    );
  }

  /* --- Selección múltiple de vinos para la promoción --- */
  function togglePick(producto) {
    setPickSel((s) => {
      const next = { ...s };
      if (next[producto]) {
        delete next[producto];
      } else {
        next[producto] = { cajas: 5, botellasPorCaja: botellasPorCajaEfectivo(producto) };
      }
      return next;
    });
  }
  function setPickCajas(producto, cajas) {
    setPickSel((s) => ({ ...s, [producto]: { ...s[producto], cajas } }));
  }
  function precioSugeridoParaLinea(producto, anada, botellasPorCaja) {
    const listaUSA = origen === "usa" ? precioListaUSA(producto) : null;
    if (listaUSA != null) return Math.round(listaUSA * 100) / 100;
    const coste = costeEnMoneda(anada, botellasPorCaja);
    if (coste == null) return 0;
    const margen = margenAuto ? margenSugeridoProducto(producto) : margenBase;
    return Math.round(precioSugerido(coste, margen) * 100) / 100;
  }

  function aplicarMargenRecomendadoATodas() {
    setLines((ls) =>
      ls.map((l) => {
        const anada = getAnada(l.producto, l.cosecha);
        const coste = costeEnMoneda(anada, l.botellasPorCaja);
        if (coste == null) return l;
        const margen = margenSugeridoProducto(l.producto);
        return { ...l, precioUnit: Math.round(precioSugerido(coste, margen) * 100) / 100 };
      })
    );
    flash("Margen recomendado aplicado (70% guarda · 48% alta rotación)");
  }

  function confirmPicker() {
    const nuevas = Object.entries(pickSel).map(([producto, sel]) => {
      const cosecha = activeVintage[producto];
      const anada = getAnada(producto, cosecha);
      const botellasPorCaja = sel.botellasPorCaja || botellasPorCajaEfectivo(producto);
      const cajas = Number(sel.cajas) || 0;
      const d = usarDepletionMax && origen === "usa" ? depletionEfectivoParaLinea(producto, cajas, cliente) : null;
      const memorizado = precioMemorizado(cliente, producto, moneda);
      return {
        id: uid(),
        producto,
        cosecha,
        cajas: sel.cajas,
        botellasPorCaja,
        precioUnit: memorizado != null ? memorizado : precioSugeridoParaLinea(producto, anada, botellasPorCaja),
        apoyoUnit: d ? Math.round((d.maxPorCaja / botellasPorCaja) * 100) / 100 : 0,
      };
    });
    setLines((ls) => [...ls, ...nuevas]);
    setPickSel({});
    setPickerFor(null);
  }

  function updateLine(id, patch) {
    setLines((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }
  function removeLine(id) {
    setLines((ls) => ls.filter((l) => l.id !== id));
  }
  function aplicarMargenATodas(margen) {
    setLines((ls) =>
      ls.map((l) => {
        const anada = getAnada(l.producto, l.cosecha);
        const coste = costeEnMoneda(anada, l.botellasPorCaja);
        if (coste == null) return l;
        return { ...l, precioUnit: Math.round(precioSugerido(coste, margen) * 100) / 100 };
      })
    );
  }
  function aplicarTarifaUSA() {
    setLines((ls) =>
      ls.map((l) => {
        const lista = precioListaUSA(l.producto);
        if (lista == null) return l;
        return { ...l, precioUnit: Math.round(lista * 100) / 100 };
      })
    );
    flash("Tarifa oficial USA aplicada donde existe precio de lista");
  }

  const computedLines = useMemo(() => {
    return lines.map((l) => {
      const anada = getAnada(l.producto, l.cosecha);
      const cajas = Number(l.cajas) || 0;
      const botellasPorCaja = Number(l.botellasPorCaja) || BOTELLAS_POR_CAJA_DEFECTO;
      const coste = costeEnMoneda(anada, botellasPorCaja);
      const cantBotellas = cajas * botellasPorCaja;
      const precio = Number(l.precioUnit) || 0;
      const apoyoUnit = Number(l.apoyoUnit) || 0;
      const costeLinea = coste != null ? coste * cantBotellas : null;
      const ingresoFacturadoLinea = precio * cantBotellas;
      const apoyoLinea = apoyoUnit * cantBotellas;
      const ingresoLinea = ingresoFacturadoLinea - apoyoLinea; // neto: lo que se queda la bodega tras el apoyo
      const margenLinea = costeLinea != null ? ingresoLinea - costeLinea : null;
      const margenPct = ingresoLinea > 0 && margenLinea != null ? margenLinea / ingresoLinea : null;
      const listaUSA = origen === "usa" ? precioListaUSA(l.producto) : null;
      const logisticaPorBotellaEUR = origen === "usa" ? gastoLogisticaCaja / botellasPorCaja : null;
      const logisticaPorBotellaMoneda = logisticaPorBotellaEUR != null ? logisticaPorBotellaEUR * tipoCambio : null;
      const margenMinimo = margenMinimoEfectivo(l.producto);
      const bajoMinimo = margenPct != null && margenPct < margenMinimo;
      const depletion = origen === "usa" ? depletionEfectivoParaLinea(l.producto, cajas, cliente) : null;
      const depletionPersonalizado = origen === "usa" && tieneDepletionPersonalizado(l.producto, cliente);
      const depletionMaxPorBotella = depletion ? depletion.maxPorCaja / botellasPorCaja : null;
      const superaDepletion = depletionMaxPorBotella != null && apoyoUnit > depletionMaxPorBotella + 0.001;
      const ocmRecuperadoLinea = origen === "usa" ? apoyoLinea * ocmRecuperacion : 0;
      const ingresoLineaOCM = ingresoLinea + ocmRecuperadoLinea; // recuperas parte del apoyo vía subvención
      const margenLineaOCM = costeLinea != null ? ingresoLineaOCM - costeLinea : null;
      const margenPctOCM = ingresoLineaOCM > 0 && margenLineaOCM != null ? margenLineaOCM / ingresoLineaOCM : null;
      return {
        ...l,
        coste,
        cantBotellas,
        costeLinea,
        ingresoLinea,
        ingresoFacturadoLinea,
        apoyoUnit,
        apoyoLinea,
        margenLinea,
        margenPct,
        listaUSA,
        logisticaPorBotellaEUR,
        logisticaPorBotellaMoneda,
        margenMinimo,
        bajoMinimo,
        depletion,
        depletionPersonalizado,
        depletionMaxPorBotella,
        superaDepletion,
        ocmRecuperadoLinea,
        ingresoLineaOCM,
        margenLineaOCM,
        margenPctOCM,
      };
    });
  }, [lines, activeVintage, origen, tipoCambio, gastoLogisticaCaja, usarIneficiencia, inefPct, margenesMinimos, ocmRecuperacion, cliente, depletionOverrides]);

  const resumen = useMemo(() => {
    const cajasTotales = computedLines.reduce((s, l) => s + (Number(l.cajas) || 0), 0);
    const botellasTotales = computedLines.reduce((s, l) => s + l.cantBotellas, 0);
    const hayCosteDesconocido = computedLines.some((l) => l.costeLinea == null && l.cantBotellas > 0);
    const vinosBajoMinimo = computedLines.filter((l) => l.bajoMinimo);
    const costeTotal = computedLines.reduce((s, l) => s + (l.costeLinea || 0), 0);
    const ingresoFacturadoTotal = computedLines.reduce((s, l) => s + l.ingresoFacturadoLinea, 0);
    const apoyoTotal = computedLines.reduce((s, l) => s + l.apoyoLinea, 0);
    const ocmRecuperadoTotal = computedLines.reduce((s, l) => s + (l.ocmRecuperadoLinea || 0), 0);
    const ingresoTotal = computedLines.reduce((s, l) => s + l.ingresoLinea, 0);
    const ingresoTotalOCM = computedLines.reduce((s, l) => s + l.ingresoLineaOCM, 0);
    const margenTotal = ingresoTotal - costeTotal;
    const margenPct = ingresoTotal > 0 ? margenTotal / ingresoTotal : null;
    const margenTotalOCM = ingresoTotalOCM - costeTotal;
    const margenPctOCM = ingresoTotalOCM > 0 ? margenTotalOCM / ingresoTotalOCM : null;
    return {
      cajasTotales, botellasTotales, costeTotal, ingresoFacturadoTotal, apoyoTotal,
      ocmRecuperadoTotal, ingresoTotal, ingresoTotalOCM, margenTotal, margenPct,
      margenTotalOCM, margenPctOCM, hayCosteDesconocido, vinosBajoMinimo,
    };
  }, [computedLines]);

  async function guardarPromo() {
    if (lines.length === 0) {
      flash("Añade al menos un vino a la promoción");
      return;
    }
    const id = uid();
    const clienteInfo = buscarCliente(cliente, clientes);
    const ingresoEUR = moneda === "USD" ? resumen.ingresoTotal / (tipoCambio || 1) : resumen.ingresoTotal;
    const pctSobreMedia = clienteInfo && clienteInfo.mediaAnual > 0 ? (ingresoEUR / clienteInfo.mediaAnual) * 100 : null;
    const impactoCliente = calcularImpactoCliente(clienteInfo, ingresoEUR, resumen.margenPct);
    const data = {
      id,
      cliente: cliente || "Sin nombre",
      nota,
      fecha: new Date().toISOString(),
      origen,
      moneda,
      tipoCambio,
      gastoLogisticaCaja: origen === "usa" ? gastoLogisticaCaja : null,
      usarIneficiencia,
      inefPct,
      usarDepletionMax,
      ocmRecuperacion: origen === "usa" ? ocmRecuperacion : null,
      lines,
      clienteMediaAnual: clienteInfo ? clienteInfo.mediaAnual : null,
      clientePctSobreMedia: pctSobreMedia,
      clienteMargenMedio: clienteInfo ? clienteInfo.margenMedio : null,
      clienteImpactoPuntos: impactoCliente ? impactoCliente.impactoPuntos : null,
      clienteMargenBlend: impactoCliente ? impactoCliente.margenBlend : null,
      resumen: {
        cajasTotales: resumen.cajasTotales,
        botellasTotales: resumen.botellasTotales,
        costeTotal: resumen.costeTotal,
        ingresoFacturadoTotal: resumen.ingresoFacturadoTotal,
        apoyoTotal: resumen.apoyoTotal,
        ocmRecuperadoTotal: resumen.ocmRecuperadoTotal,
        ingresoTotal: resumen.ingresoTotal,
        margenPct: resumen.margenPct,
        margenPctOCM: resumen.margenPctOCM,
      },
    };
    try {
      const r = await storage.set("promo:" + id, JSON.stringify(data), false);
      if (!r) throw new Error("fallo al guardar");
      setSaved((s) => [{ key: "promo:" + id, data }, ...s]);
      flash("Promoción guardada");
    } catch (e) {
      flash("No se pudo guardar (revisa la conexión)");
    }
  }

  async function borrarPromo(key) {
    try {
      await storage.delete(key, false);
      setSaved((s) => s.filter((x) => x.key !== key));
      flash("Promoción eliminada");
    } catch (e) {
      flash("No se pudo eliminar");
    }
  }

  function cargarPromo(data) {
    setCliente(data.cliente === "Sin nombre" ? "" : data.cliente);
    setNota(data.nota || "");
    setOrigenState(data.origen || "usa");
    if (data.tipoCambio) setTipoCambioState(data.tipoCambio);
    if (data.gastoLogisticaCaja != null) setGastoLogisticaCajaState(data.gastoLogisticaCaja);
    if (data.usarIneficiencia != null) setUsarIneficienciaState(data.usarIneficiencia);
    if (data.inefPct != null) setInefPctState(data.inefPct);
    if (data.usarDepletionMax != null) setUsarDepletionMaxState(data.usarDepletionMax);
    if (data.ocmRecuperacion != null) setOcmRecuperacionState(data.ocmRecuperacion);
    setLines(
      (data.lines || []).map((l) => ({ ...l, id: uid() }))
    );
    setTab("promo");
    flash("Promoción cargada — puedes editarla");
  }

  function nuevaPromo() {
    setLines([]);
    setCliente("");
    setNota("");
    flash("Promoción en blanco");
  }

  return (
    <div style={styles.app}>
      <style>{CSS}</style>

      <header style={styles.header}>
        <div style={styles.headerRows} aria-hidden="true" />
        <div style={styles.headerInner}>
          <div style={styles.logoWrap}>
            <div style={styles.logoWordmark}>PRADOREY</div>
            <div style={styles.logoTagline}>El vino como principio</div>
          </div>
          <div style={styles.headerTitle}>Promociones</div>
        </div>
      </header>

      {!storageOk && (
        <div style={styles.warnBar}>
          No se puede guardar de forma permanente ahora mismo — los cambios solo durarán esta sesión.
        </div>
      )}

      <main style={styles.main}>
        {!ready ? (
          <div style={styles.loading}>Descorchando datos…</div>
        ) : tab === "costes" ? (
          <CostesTab
            catalogo={catalogo}
            grupos={GRUPOS}
            activeVintage={activeVintage}
            setVintageFor={setVintageFor}
            openProduct={openProduct}
            setOpenProduct={setOpenProduct}
            usarIneficiencia={usarIneficiencia}
            inefPct={inefPct}
            margenesMinimos={margenesMinimos}
            setMargenMinimoDe={setMargenMinimoDe}
            addAnada={addAnada}
            removeAnada={removeAnada}
          />
        ) : tab === "promo" ? (
          <PromoTab
            cliente={cliente}
            setCliente={setCliente}
            nota={nota}
            setNota={setNota}
            margenBase={margenBase}
            setMargenBase={setMargenBase}
            margenAuto={margenAuto}
            setMargenAuto={setMargenAuto}
            computedLines={computedLines}
            resumen={resumen}
            updateLine={updateLine}
            removeLine={removeLine}
            aplicarMargenATodas={aplicarMargenATodas}
            aplicarMargenRecomendadoATodas={aplicarMargenRecomendadoATodas}
            aplicarTarifaUSA={aplicarTarifaUSA}
            depletionOverrides={depletionOverrides}
            tablaDepletionEfectiva={tablaDepletionEfectiva}
            setDepletionOverridePara={setDepletionOverridePara}
            quitarDepletionOverride={quitarDepletionOverride}
            clientes={clientes}
            addClienteExtra={addClienteExtra}
            removeClienteExtra={removeClienteExtra}
            setFacturacionCliente={setFacturacionCliente}
            precioMemorizado={precioMemorizado}
            guardarPrecioCliente={guardarPrecioCliente}
            quitarPrecioCliente={quitarPrecioCliente}
            pickerFor={pickerFor}
            setPickerFor={setPickerFor}
            pickSel={pickSel}
            togglePick={togglePick}
            setPickCajas={setPickCajas}
            confirmPicker={confirmPicker}
            catalogo={catalogo}
            activeVintage={activeVintage}
            getAnada={getAnada}
            guardarPromo={guardarPromo}
            nuevaPromo={nuevaPromo}
            origen={origen}
            cambiarOrigen={cambiarOrigen}
            moneda={moneda}
            tipoCambio={tipoCambio}
            setTipoCambio={setTipoCambio}
            gastoLogisticaCaja={gastoLogisticaCaja}
            setGastoLogisticaCaja={setGastoLogisticaCaja}
            usarIneficiencia={usarIneficiencia}
            setUsarIneficiencia={setUsarIneficiencia}
            inefPct={inefPct}
            setInefPct={setInefPct}
            usarDepletionMax={usarDepletionMax}
            setUsarDepletionMax={setUsarDepletionMax}
            ocmRecuperacion={ocmRecuperacion}
            setOcmRecuperacion={setOcmRecuperacion}
          />
        ) : (
          <GuardadasTab saved={saved} cargarPromo={cargarPromo} borrarPromo={borrarPromo} />
        )}
      </main>

      {toast && <div style={styles.toast}>{toast}</div>}

      <nav style={styles.tabbar}>
        <TabButton label="Costes" active={tab === "costes"} onClick={() => setTab("costes")} icon={<IconGrapes />} />
        <TabButton label="Promoción" active={tab === "promo"} onClick={() => setTab("promo")} icon={<IconGlass />} badge={lines.length || null} />
        <TabButton label="Guardadas" active={tab === "guardadas"} onClick={() => setTab("guardadas")} icon={<IconBook />} />
      </nav>
    </div>
  );
}

/* ============================================================
   TAB: COSTES — catálogo con añada activa
   ============================================================ */
function CostesTab({ catalogo, grupos, activeVintage, setVintageFor, openProduct, setOpenProduct, usarIneficiencia, inefPct, margenesMinimos, setMargenMinimoDe, addAnada, removeAnada }) {
  const [addingFor, setAddingFor] = useState(null);
  const [formCosecha, setFormCosecha] = useState("");
  const [formCoste, setFormCoste] = useState("");

  function costeMostrar(anada) {
    if (!anada || anada.coste == null) return null;
    if (!usarIneficiencia) return anada.coste;
    return Math.round(anada.coste * (1 + (Number(inefPct) || 0) / 100) * 10000) / 10000;
  }

  function abrirFormulario(producto) {
    setAddingFor(producto);
    setFormCosecha("");
    setFormCoste("");
  }
  function guardarAnada(producto) {
    const coste = Number(formCoste);
    if (!formCosecha.trim() || !coste || coste <= 0) return;
    const total = Math.round(coste * (1 + (Number(inefPct) || 0) / 100) * 10000) / 10000;
    addAnada(producto, formCosecha.trim(), coste, total);
    setAddingFor(null);
  }
  const formTotal = formCoste ? Math.round(Number(formCoste) * (1 + (Number(inefPct) || 0) / 100) * 10000) / 10000 : null;

  return (
    <div style={styles.section}>
      <p style={styles.helpText}>
        Marca qué añada estáis vendiendo <strong>ahora mismo</strong> de cada vino. Por defecto he propuesto la
        más reciente de cada uno — cámbiala cuando quieras, se recuerda para la próxima vez.
      </p>

      <p style={styles.helpTextSmall}>
        Los costes de aquí abajo usan{" "}
        {usarIneficiencia ? `el coste + ${inefPct}% de ineficiencia de producción` : "el coste oficial, sin ineficiencia"}.
        Cambia esa opción y el porcentaje desde la pestaña Promoción.
      </p>

      {grupos.map((g) => (
        <div key={g}>
          <div style={styles.groupLabel}>{g}</div>
          {catalogo
            .filter((p) => p.grupo === g)
            .map((p) => {
              const activa = activeVintage[p.producto];
              const anada = p.anadas.find((a) => String(a.cosecha) === String(activa));
              const isOpen = openProduct === p.producto;
              const costeMostrado = costeMostrar(anada);
              const minimoEfectivo = margenesMinimos[p.producto] != null && margenesMinimos[p.producto] !== ""
                ? Number(margenesMinimos[p.producto])
                : margenMinimoProducto(p.producto);
              return (
                <div key={p.producto} style={styles.card}>
                  <button
                    style={styles.cardHead}
                    onClick={() => setOpenProduct(isOpen ? null : p.producto)}
                  >
                    <div>
                      <div style={styles.cardTitle}>
                        {p.producto}
                        {esAltaRotacion(p.producto) && <span style={styles.badgeRotacion}>alta rotación</span>}
                      </div>
                      <div style={styles.cardSub}>
                        Añada activa <strong>{activa}</strong> · coste{" "}
                        <span style={styles.mono}>{costeMostrado != null ? euro(costeMostrado) : "—"}</span>/ud
                        {" "}· sugerido {pct(margenSugeridoProducto(p.producto))} · mínimo aviso {pct(minimoEfectivo)}
                      </div>
                    </div>
                    <span style={{ ...styles.chevron, transform: isOpen ? "rotate(90deg)" : "none" }}>›</span>
                  </button>
                  {isOpen && (
                    <div style={styles.margenMinimoRow}>
                      <label style={styles.fieldLabel}>Margen mínimo — avisa si una promoción baja de aquí</label>
                      <div style={styles.margenMinimoInputRow}>
                        <input
                          type="number"
                          min="0"
                          max="95"
                          step="1"
                          style={styles.numInputSmall}
                          value={Math.round(minimoEfectivo * 100)}
                          onChange={(e) => setMargenMinimoDe(p.producto, Number(e.target.value) / 100)}
                        />
                        <span style={styles.tipoCambioLabel}>%</span>
                        {margenesMinimos[p.producto] != null && margenesMinimos[p.producto] !== "" && (
                          <button
                            style={styles.pickerCancel}
                            onClick={() => setMargenMinimoDe(p.producto, "")}
                          >
                            Restablecer ({pct(margenMinimoProducto(p.producto))})
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                  {isOpen && (
                    <div style={styles.vintageGrid}>
                      {p.anadas.map((a) => {
                        const sel = String(a.cosecha) === String(activa);
                        const c = costeMostrar(a);
                        return (
                          <div key={a.cosecha} style={styles.vintageChipWrap}>
                            <button
                              onClick={() => setVintageFor(p.producto, a.cosecha)}
                              style={{
                                ...styles.vintageChip,
                                ...(sel ? styles.vintageChipActive : {}),
                              }}
                            >
                              <span>
                                {a.cosecha}
                                {a.extra ? " ✎" : ""}
                              </span>
                              <span style={styles.vintageChipCost}>{c != null ? euro(c) : "—"}</span>
                            </button>
                            {a.extra && (
                              <button
                                style={styles.vintageChipDelete}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeAnada(p.producto, a.cosecha);
                                }}
                                aria-label={`Eliminar añada ${a.cosecha}`}
                              >
                                ✕
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {isOpen && (
                    <div style={styles.addAnadaBox}>
                      {addingFor === p.producto ? (
                        <>
                          <div style={styles.lineGrid2}>
                            <div style={styles.field}>
                              <label style={styles.fieldLabel}>Añada</label>
                              <input
                                style={styles.numInput}
                                placeholder="p. ej. 2026"
                                value={formCosecha}
                                onChange={(e) => setFormCosecha(e.target.value)}
                              />
                            </div>
                            <div style={styles.field}>
                              <label style={styles.fieldLabel}>Coste estándar (€)</label>
                              <input
                                type="number"
                                min="0"
                                step="0.0001"
                                style={styles.numInput}
                                value={formCoste}
                                onChange={(e) => setFormCoste(e.target.value)}
                              />
                            </div>
                          </div>
                          <p style={styles.helpTextSmall}>
                            Con la ineficiencia actual ({inefPct}%): {formTotal != null ? euro(formTotal) : "—"}. Este
                            porcentaje se aplica igual a todas las añadas y se cambia desde la pestaña Promoción.
                          </p>
                          <div style={styles.actionsRow}>
                            <button style={styles.pickerCancel} onClick={() => setAddingFor(null)}>Cancelar</button>
                            <button style={styles.marginApplyUSA} onClick={() => guardarAnada(p.producto)}>Guardar añada</button>
                          </div>
                        </>
                      ) : (
                        <button style={styles.addLineBtnSmall} onClick={() => abrirFormulario(p.producto)}>
                          + Añadir añada
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      ))}
    </div>
  );
}

/* ============================================================
   TAB: PROMOCIÓN — calculadora cruzada por volumen
   ============================================================ */
function PromoTab(props) {
  const {
    cliente, setCliente, nota, setNota,
    margenBase, setMargenBase, margenAuto, setMargenAuto,
    computedLines, resumen,
    updateLine, removeLine, aplicarMargenATodas, aplicarMargenRecomendadoATodas, aplicarTarifaUSA,
    pickerFor, setPickerFor,
    pickSel, togglePick, setPickCajas, confirmPicker,
    catalogo, activeVintage, getAnada,
    guardarPromo, nuevaPromo,
    origen, cambiarOrigen, moneda, tipoCambio, setTipoCambio,
    gastoLogisticaCaja, setGastoLogisticaCaja,
    usarIneficiencia, setUsarIneficiencia, inefPct, setInefPct, usarDepletionMax, setUsarDepletionMax,
    ocmRecuperacion, setOcmRecuperacion,
    depletionOverrides, tablaDepletionEfectiva, setDepletionOverridePara, quitarDepletionOverride,
    clientes, addClienteExtra, removeClienteExtra, setFacturacionCliente,
    precioMemorizado, guardarPrecioCliente, quitarPrecioCliente,
  } = props;
  const numSeleccionados = Object.keys(pickSel).length;
  const clienteInfo = buscarCliente(cliente, clientes);
  const ingresoEUR = moneda === "USD" ? resumen.ingresoTotal / (tipoCambio || 1) : resumen.ingresoTotal;
  const pctSobreMedia = clienteInfo && clienteInfo.mediaAnual > 0 ? (ingresoEUR / clienteInfo.mediaAnual) * 100 : null;

  const [addingCliente, setAddingCliente] = useState(false);
  const [nuevoClienteMedia, setNuevoClienteMedia] = useState("");

  const [editFacturacion, setEditFacturacion] = useState(false);
  const [facturacionRows, setFacturacionRows] = useState([]);

  function abrirEditorFacturacion() {
    const base = (clienteInfo?.facturacionAnual || []).map((f) => ({ anio: String(f.anio), total: String(f.total) }));
    setFacturacionRows(base.length ? base : [{ anio: "", total: "" }]);
    setEditFacturacion(true);
  }
  function actualizarFilaFacturacion(idx, campo, valor) {
    setFacturacionRows((rs) => rs.map((r, i) => (i === idx ? { ...r, [campo]: valor } : r)));
  }
  function anadirFilaFacturacion() {
    setFacturacionRows((rs) => [...rs, { anio: "", total: "" }]);
  }
  function quitarFilaFacturacion(idx) {
    setFacturacionRows((rs) => rs.filter((_, i) => i !== idx));
  }
  function guardarFacturacion() {
    const entradas = facturacionRows
      .filter((r) => r.anio !== "" && r.total !== "" && Number(r.total) >= 0)
      .map((r) => ({ anio: Number(r.anio) || r.anio, total: Number(r.total) }));
    setFacturacionCliente(cliente, entradas);
    setEditFacturacion(false);
  }

  const [editDepletionId, setEditDepletionId] = useState(null);
  const [editRows, setEditRows] = useState([]);

  function abrirEditorDepletion(l) {
    const tabla = tablaDepletionEfectiva(l.producto, cliente) || {};
    const rows = Object.entries(tabla)
      .map(([tramo, importe]) => ({ tramo: String(tramo), importe: String(importe) }))
      .sort((a, b) => Number(a.tramo) - Number(b.tramo));
    setEditRows(rows.length ? rows : [{ tramo: "", importe: "" }]);
    setEditDepletionId(l.id);
  }
  function actualizarFila(idx, campo, valor) {
    setEditRows((rs) => rs.map((r, i) => (i === idx ? { ...r, [campo]: valor } : r)));
  }
  function anadirFila() {
    setEditRows((rs) => [...rs, { tramo: "", importe: "" }]);
  }
  function quitarFila(idx) {
    setEditRows((rs) => rs.filter((_, i) => i !== idx));
  }
  function guardarEditorDepletion(producto) {
    const tabla = {};
    editRows.forEach((r) => {
      const t = Number(r.tramo);
      const v = Number(r.importe);
      if (t > 0 && v >= 0 && r.tramo !== "" && r.importe !== "") tabla[t] = v;
    });
    setDepletionOverridePara(cliente, producto, tabla);
    setEditDepletionId(null);
  }
  const impactoCliente = calcularImpactoCliente(clienteInfo, ingresoEUR, resumen.margenPct);

  return (
    <div style={styles.section}>
      <div style={styles.formRow}>
        <span style={styles.label}>Origen de la promoción</span>
        <div style={styles.origenRow}>
          <button
            onClick={() => cambiarOrigen("usa")}
            style={{ ...styles.origenPill, ...(origen === "usa" ? styles.origenPillActive : {}) }}
          >
            Almacén USA · New Jersey ($)
          </button>
          <button
            onClick={() => cambiarOrigen("bodega")}
            style={{ ...styles.origenPill, ...(origen === "bodega" ? styles.origenPillActive : {}) }}
          >
            EXW Bodega (€)
          </button>
        </div>
        {origen === "usa" ? (
          <>
            <div style={styles.tipoCambioRow}>
              <span style={styles.tipoCambioLabel}>1 € =</span>
              <input
                type="number"
                min="0.5"
                step="0.001"
                style={styles.numInputSmall}
                value={tipoCambio}
                onChange={(e) => setTipoCambio(Number(e.target.value) || 0)}
              />
              <span style={styles.tipoCambioLabel}>USD</span>
            </div>
            <div style={styles.tipoCambioRow}>
              <span style={styles.tipoCambioLabel}>Gasto logístico</span>
              <input
                type="number"
                min="0"
                step="0.5"
                style={styles.numInputSmall}
                value={gastoLogisticaCaja}
                onChange={(e) => setGastoLogisticaCaja(Number(e.target.value) || 0)}
              />
              <span style={styles.tipoCambioLabel}>€/caja</span>
            </div>
            <p style={styles.helpTextSmall}>
              Se reparte entre las botellas de cada caja y se suma al coste antes de calcular el margen.
            </p>
          </>
        ) : (
          <p style={styles.helpTextSmall}>
            En bodega, las cajas de 12 pasan automáticamente a cajas de 6.
          </p>
        )}
      </div>

      <div style={styles.ineficienciaBox}>
        <div style={styles.ineficienciaHead}>
          <span style={styles.label}>Coste con ineficiencia de producción (+{inefPct}%)</span>
          <button
            style={{ ...styles.switchBtn, ...(usarIneficiencia ? styles.switchBtnOn : {}) }}
            onClick={() => setUsarIneficiencia(!usarIneficiencia)}
            role="switch"
            aria-checked={usarIneficiencia}
          >
            <span style={{ ...styles.switchDot, ...(usarIneficiencia ? styles.switchDotOn : {}) }} />
          </button>
        </div>
        {usarIneficiencia && (
          <div style={styles.tipoCambioRow}>
            <span style={styles.tipoCambioLabel}>Porcentaje de ineficiencia</span>
            <input
              type="number"
              min="0"
              max="50"
              step="0.5"
              style={styles.numInputSmall}
              value={inefPct}
              onChange={(e) => setInefPct(Number(e.target.value) || 0)}
            />
            <span style={styles.tipoCambioLabel}>%</span>
          </div>
        )}
        <p style={styles.helpTextSmall}>
          {usarIneficiencia
            ? `Activado: usa coste + ${inefPct}% como colchón para fijar tarifas. El coste oficial del vino sigue siendo el de la primera columna del Excel. El porcentaje se aplica igual a todas las añadas, incluidas las que añadas a mano en Costes.`
            : "Desactivado: usa el coste oficial de producción, sin ineficiencia añadida."}
        </p>

        {origen === "usa" && (
          <>
            <div style={{ ...styles.ineficienciaHead, marginTop: 12 }}>
              <span style={styles.label}>Aplicar Depletion Allowance máximo automáticamente</span>
              <button
                style={{ ...styles.switchBtn, ...(usarDepletionMax ? styles.switchBtnOn : {}) }}
                onClick={() => setUsarDepletionMax(!usarDepletionMax)}
                role="switch"
                aria-checked={usarDepletionMax}
              >
                <span style={{ ...styles.switchDot, ...(usarDepletionMax ? styles.switchDotOn : {}) }} />
              </button>
            </div>
            <p style={styles.helpTextSmall}>
              {usarDepletionMax
                ? "Activado: al añadir un vino con tabla de Depletion Allowance, el apoyo a la cuenta se rellena solo con el máximo del tramo de cajas. Si cambias las cajas después, pulsa \"Usar máximo\" en la línea para actualizarlo."
                : "Desactivado: el apoyo a la cuenta se queda en 0 y lo rellenas tú (o pulsas \"Usar máximo\" línea a línea)."}
            </p>

            <div style={styles.tipoCambioRow}>
              <span style={styles.tipoCambioLabel}>Del apoyo a cuentas, recuperas vía OCM</span>
              <input
                type="number"
                min="0"
                max="100"
                step="1"
                style={styles.numInputSmall}
                value={Math.round(ocmRecuperacion * 100)}
                onChange={(e) => setOcmRecuperacion(Number(e.target.value) / 100)}
              />
              <span style={styles.tipoCambioLabel}>%</span>
            </div>
            <p style={styles.helpTextSmall}>
              Es una estimación aparte del margen real: el apoyo se sigue restando entero del ingreso, pero
              te muestro también cómo quedaría el margen si recuperas ese % vía subvención OCM.
            </p>
          </>
        )}
      </div>

      <div style={styles.formRow}>
        <label style={styles.label}>Cliente / promoción</label>
        <input
          style={styles.input}
          placeholder="p. ej. Distribuidor Norte — pedido volumen"
          value={cliente}
          onChange={(e) => {
            setCliente(e.target.value);
            setAddingCliente(false);
          }}
          list="lista-clientes-historico"
        />
        <datalist id="lista-clientes-historico">
          {clientes.map((c) => (
            <option key={c.nombre} value={c.nombre} />
          ))}
        </datalist>

        {!clienteInfo && cliente.trim() && (
          addingCliente ? (
            <div style={styles.depletionEditorBox}>
              <p style={styles.helpTextSmall}>
                "{cliente.trim()}" no está en la lista. Añádelo (opcional: facturación anual estimada, para poder comparar futuras promociones):
              </p>
              <div style={styles.tipoCambioRow}>
                <span style={styles.tipoCambioLabel}>Media anual estimada</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  style={styles.numInputSmall}
                  value={nuevoClienteMedia}
                  onChange={(e) => setNuevoClienteMedia(e.target.value)}
                />
                <span style={styles.tipoCambioLabel}>€ (opcional)</span>
              </div>
              <div style={styles.actionsRow}>
                <button style={styles.pickerCancel} onClick={() => setAddingCliente(false)}>Cancelar</button>
                <button
                  style={styles.marginApplyUSA}
                  onClick={() => {
                    addClienteExtra(cliente, nuevoClienteMedia ? Number(nuevoClienteMedia) : null, null);
                    setNuevoClienteMedia("");
                    setAddingCliente(false);
                  }}
                >
                  Guardar cliente
                </button>
              </div>
            </div>
          ) : (
            <button style={styles.usarMaximoBtn} onClick={() => setAddingCliente(true)}>
              + Añadir "{cliente.trim()}" como cliente nuevo
            </button>
          )
        )}

        {clienteInfo && (
          <div style={styles.clienteRef}>
            {clienteInfo.mediaAnual != null ? (
              <>
                Media anual{clienteInfo.mediaAnualReal ? ` (real, últimos ${Math.min(clienteInfo.facturacionAnual.length, 3)} años)` : clienteInfo.extra ? " (estimada)" : " (últimos 3 años, dato general)"}: <strong>{euro(clienteInfo.mediaAnual)}</strong>
                {resumen.ingresoTotal > 0 && (
                  <>
                    {" "}· esta promoción representa{" "}
                    <strong style={{ color: pctSobreMedia > 50 ? "#A6493B" : "#3E1420" }}>
                      {pctSobreMedia.toLocaleString("es-ES", { maximumFractionDigits: 1 })}%
                    </strong>{" "}
                    de su compra media anual
                    {moneda === "USD" ? " (convertido a €)" : ""}
                  </>
                )}
              </>
            ) : clienteInfo.extra ? (
              "Cliente añadido a mano, sin facturación estimada todavía."
            ) : null}
            {clienteInfo.margenes && clienteInfo.margenes.length > 0 && (
              <div style={{ marginTop: clienteInfo.mediaAnual != null ? 6 : 0 }}>
                Rentabilidad histórica:{" "}
                {clienteInfo.margenes.map((m) => `${m.anio} ${pct(m.margen)}`).join(" · ")}
                {" "}(media {pct(clienteInfo.margenMedio)})
              </div>
            )}

            {editFacturacion ? (
              <div style={styles.depletionEditorBox}>
                <p style={styles.helpTextSmall}>
                  Facturación anual de <strong>{clienteInfo.nombre}</strong>. La media siempre se calcula con los últimos 3 años que hayas metido aquí.
                </p>
                {facturacionRows.map((r, idx) => (
                  <div key={idx} style={styles.depletionEditorRow}>
                    <input
                      type="number"
                      placeholder="año"
                      style={styles.numInputSmall}
                      value={r.anio}
                      onChange={(e) => actualizarFilaFacturacion(idx, "anio", e.target.value)}
                    />
                    <span style={styles.tipoCambioLabel}>→</span>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="€"
                      style={styles.numInputSmall}
                      value={r.total}
                      onChange={(e) => actualizarFilaFacturacion(idx, "total", e.target.value)}
                    />
                    <span style={styles.tipoCambioLabel}>€</span>
                    <button style={styles.vintageChipDelete} onClick={() => quitarFilaFacturacion(idx)} aria-label="Quitar año">✕</button>
                  </div>
                ))}
                <button style={styles.pickerCancel} onClick={anadirFilaFacturacion}>+ Añadir año</button>
                <div style={styles.actionsRow}>
                  <button style={styles.pickerCancel} onClick={() => setEditFacturacion(false)}>Cancelar</button>
                  <button style={styles.marginApplyUSA} onClick={guardarFacturacion}>Guardar facturación</button>
                </div>
              </div>
            ) : (
              <button style={styles.usarMaximoBtn} onClick={abrirEditorFacturacion}>
                {clienteInfo.facturacionAnual && clienteInfo.facturacionAnual.length > 0
                  ? "Editar facturación por año"
                  : "Introducir facturación por año"}
              </button>
            )}

            {clienteInfo.extra && (
              <button
                style={styles.usarMaximoBtn}
                onClick={() => removeClienteExtra(clienteInfo.nombre)}
              >
                Eliminar este cliente de la lista
              </button>
            )}
          </div>
        )}
        {impactoCliente && (
          <div style={impactoCliente.alerta ? styles.avisoMinimo : styles.clienteRef}>
            {impactoCliente.alerta ? "⚠ " : ""}
            Esta promoción pesa el{" "}
            {(impactoCliente.pesoPromo * 100).toLocaleString("es-ES", { maximumFractionDigits: 1 })}%
            {" "}de su negocio combinado con este cliente y llevaría su rentabilidad media anual de{" "}
            {pct(clienteInfo.margenMedio)} a {pct(impactoCliente.margenBlend)}
            {" "}({impactoCliente.impactoPuntos > 0 ? "-" : "+"}
            {Math.abs(impactoCliente.impactoPuntos * 100).toLocaleString("es-ES", { maximumFractionDigits: 1 })} puntos)
            {impactoCliente.alerta ? " — impacto significativo en su cuenta." : "."}
          </div>
        )}
      </div>

      <div style={styles.marginBar}>
        <span style={styles.label}>Margen al añadir vinos</span>
        <div style={styles.marginOptions}>
          <button
            onClick={() => setMargenAuto(true)}
            style={{ ...styles.marginPill, ...(margenAuto ? styles.marginPillActive : {}) }}
          >
            Recomendado
          </button>
          {MARGENES_REF.map((m) => (
            <button
              key={m}
              onClick={() => {
                setMargenBase(m);
                setMargenAuto(false);
              }}
              style={{ ...styles.marginPill, ...(!margenAuto && margenBase === m ? styles.marginPillActive : {}) }}
            >
              {pct(m)}
            </button>
          ))}
          <button
            style={styles.marginApply}
            onClick={() => (margenAuto ? aplicarMargenRecomendadoATodas() : aplicarMargenATodas(margenBase))}
            disabled={computedLines.length === 0}
          >
            Aplicar a todas
          </button>
        </div>
        <p style={styles.helpTextSmall}>
          {margenAuto
            ? "Automático: 70% en vinos de guarda, 48% en los de alta rotación (Lía, Origen, Gama 10 Meses, 3 Meses)."
            : `Fijo: ${pct(margenBase)} para todos los vinos que añadas.`}
        </p>
        {origen === "usa" && (
          <button
            style={styles.marginApplyUSA}
            onClick={aplicarTarifaUSA}
            disabled={computedLines.length === 0}
          >
            Usar tarifa oficial USA donde exista
          </button>
        )}
      </div>

      <button style={styles.addLineBtn} onClick={() => setPickerFor("new")}>
        + Elegir vinos para la promoción
      </button>

      {pickerFor === "new" && (
        <div style={styles.pickerBox}>
          <div style={styles.pickerScroll}>
            {catalogo.map((p) => {
              const sel = pickSel[p.producto];
              return (
                <div key={p.producto} style={styles.pickerItem}>
                  <button type="button" style={styles.pickerCheckRow} onClick={() => togglePick(p.producto)}>
                    <span style={{ ...styles.pickerCheck, ...(sel ? styles.pickerCheckActive : {}) }}>
                      {sel ? "✓" : ""}
                    </span>
                    <span style={styles.pickerName}>{p.producto}</span>
                    <span style={styles.pickerVintage}>{activeVintage[p.producto]}</span>
                  </button>
                  {sel && (
                    <div style={styles.pickerCajasRow}>
                      <label style={styles.fieldLabel}>Nº de cajas</label>
                      <input
                        type="number"
                        min="1"
                        style={styles.numInputSmall}
                        value={sel.cajas}
                        onChange={(e) => setPickCajas(p.producto, e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div style={styles.pickerFooter}>
            <button style={styles.pickerCancel} onClick={() => setPickerFor(null)}>Cancelar</button>
            <button style={styles.primaryBtn} disabled={numSeleccionados === 0} onClick={confirmPicker}>
              Añadir {numSeleccionados > 0 ? numSeleccionados : ""} vino{numSeleccionados === 1 ? "" : "s"}
            </button>
          </div>
        </div>
      )}

      {computedLines.length === 0 ? (
        <div style={styles.emptyState}>
          Todavía no hay vinos en esta promoción. Añade dos o más para calcular una oferta cruzada por volumen.
        </div>
      ) : (
        <div style={styles.linesWrap}>
          {computedLines.map((l) => {
            const anadasProducto = catalogo.find((p) => p.producto === l.producto)?.anadas || [];
            return (
              <div key={l.id} style={styles.lineCard}>
                <div style={styles.lineHead}>
                  <div style={styles.lineTitle}>
                    {l.producto}
                    {esAltaRotacion(l.producto) && <span style={styles.badgeRotacion}>alta rotación</span>}
                  </div>
                  <button style={styles.lineRemove} onClick={() => removeLine(l.id)} aria-label="Quitar">✕</button>
                </div>

                <div style={styles.lineGrid2}>
                  <div style={styles.field}>
                    <label style={styles.fieldLabel}>Añada</label>
                    <select
                      style={styles.select}
                      value={l.cosecha}
                      onChange={(e) => updateLine(l.id, { cosecha: e.target.value })}
                    >
                      {anadasProducto.map((a) => (
                        <option key={a.cosecha} value={a.cosecha}>{a.cosecha}</option>
                      ))}
                    </select>
                  </div>
                  <div style={styles.field}>
                    <label style={styles.fieldLabel}>Cajas</label>
                    <input
                      type="number"
                      min="0"
                      style={styles.numInput}
                      value={l.cajas}
                      onChange={(e) => updateLine(l.id, { cajas: e.target.value })}
                    />
                  </div>
                  <div style={styles.field}>
                    <label style={styles.fieldLabel}>Botellas/caja</label>
                    <input
                      type="number"
                      min="1"
                      style={styles.numInput}
                      value={l.botellasPorCaja}
                      onChange={(e) => updateLine(l.id, { botellasPorCaja: e.target.value })}
                    />
                  </div>
                  <div style={styles.field}>
                    <label style={styles.fieldLabel}>Precio/botella ({moneda === "USD" ? "$" : "€"})</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      style={styles.numInput}
                      value={l.precioUnit}
                      onChange={(e) => updateLine(l.id, { precioUnit: e.target.value })}
                    />
                  </div>
                  <div style={styles.field}>
                    <label style={styles.fieldLabel}>Apoyo cuenta/botella ({moneda === "USD" ? "$" : "€"})</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      style={styles.numInput}
                      value={l.apoyoUnit}
                      onChange={(e) => updateLine(l.id, { apoyoUnit: e.target.value })}
                    />
                    {l.depletionMaxPorBotella != null && (
                      <button
                        style={styles.usarMaximoBtn}
                        onClick={() => updateLine(l.id, { apoyoUnit: Math.round(l.depletionMaxPorBotella * 100) / 100 })}
                      >
                        Usar máximo ({money(l.depletionMaxPorBotella, "USD")})
                      </button>
                    )}
                  </div>
                </div>

                {cliente.trim() && (() => {
                  const memo = precioMemorizado(cliente, l.producto, moneda);
                  const coincide = memo != null && Math.abs(memo - Number(l.precioUnit)) < 0.005;
                  return (
                    <div style={styles.listaRef}>
                      {memo != null ? (
                        <>
                          Precio memorizado para <strong>{cliente.trim()}</strong>: {money(memo, moneda)}/botella
                          {coincide ? " (en uso)" : ""}
                          {!coincide && (
                            <>
                              <button style={styles.usarMaximoBtn} onClick={() => updateLine(l.id, { precioUnit: memo })}>
                                Usar memorizado
                              </button>
                              <button
                                style={styles.usarMaximoBtn}
                                onClick={() => guardarPrecioCliente(cliente, l.producto, moneda, Number(l.precioUnit) || 0)}
                              >
                                Actualizar memorizado a {money(Number(l.precioUnit) || 0, moneda)}
                              </button>
                            </>
                          )}
                          <button style={styles.usarMaximoBtn} onClick={() => quitarPrecioCliente(cliente, l.producto, moneda)}>
                            Olvidar
                          </button>
                        </>
                      ) : (
                        <button
                          style={styles.usarMaximoBtn}
                          onClick={() => guardarPrecioCliente(cliente, l.producto, moneda, Number(l.precioUnit) || 0)}
                        >
                          Memorizar {money(Number(l.precioUnit) || 0, moneda)}/botella para {cliente.trim()}
                        </button>
                      )}
                    </div>
                  );
                })()}

                {l.listaUSA != null && (
                  <div style={styles.listaRef}>
                    Tarifa oficial USA: {money(l.listaUSA, "USD")}/botella
                  </div>
                )}
                {l.logisticaPorBotellaMoneda != null && (
                  <div style={styles.listaRef}>
                    Logística: {euro(gastoLogisticaCaja)}/caja ÷ {l.botellasPorCaja} = {money(l.logisticaPorBotellaMoneda, moneda)}/botella
                    {" "}(ya incluida en el coste)
                  </div>
                )}
                {origen === "usa" && (
                  <>
                    {l.depletion != null && (
                      <div style={styles.listaRef}>
                        Depletion allowance máximo a {l.cajas} cajas (tramo {l.depletion.tramo}+): {money(l.depletion.maxPorCaja, "USD")}/caja
                        {" "}({money(l.depletionMaxPorBotella, "USD")}/botella)
                        {l.depletionPersonalizado ? " · personalizado para este cliente" : ""}
                      </div>
                    )}
                    {cliente.trim() ? (
                      editDepletionId === l.id ? (
                        <div style={styles.depletionEditorBox}>
                          <p style={styles.helpTextSmall}>
                            Tramos (cajas mínimas) e importe máximo ($/caja) para <strong>{cliente.trim()}</strong> con este vino:
                          </p>
                          {editRows.map((r, idx) => (
                            <div key={idx} style={styles.depletionEditorRow}>
                              <input
                                type="number"
                                min="1"
                                placeholder="cajas"
                                style={styles.numInputSmall}
                                value={r.tramo}
                                onChange={(e) => actualizarFila(idx, "tramo", e.target.value)}
                              />
                              <span style={styles.tipoCambioLabel}>cajas →</span>
                              <input
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="$/caja"
                                style={styles.numInputSmall}
                                value={r.importe}
                                onChange={(e) => actualizarFila(idx, "importe", e.target.value)}
                              />
                              <span style={styles.tipoCambioLabel}>US$/caja</span>
                              <button style={styles.vintageChipDelete} onClick={() => quitarFila(idx)} aria-label="Quitar tramo">✕</button>
                            </div>
                          ))}
                          <button style={styles.pickerCancel} onClick={anadirFila}>+ Añadir tramo</button>
                          <div style={styles.actionsRow}>
                            <button style={styles.pickerCancel} onClick={() => setEditDepletionId(null)}>Cancelar</button>
                            <button style={styles.marginApplyUSA} onClick={() => guardarEditorDepletion(l.producto)}>
                              Guardar para {cliente.trim()}
                            </button>
                          </div>
                          {l.depletionPersonalizado && (
                            <button
                              style={styles.pickerCancel}
                              onClick={() => {
                                quitarDepletionOverride(cliente, l.producto);
                                setEditDepletionId(null);
                              }}
                            >
                              Quitar personalización y volver al general
                            </button>
                          )}
                        </div>
                      ) : (
                        <button style={styles.usarMaximoBtn} onClick={() => abrirEditorDepletion(l)}>
                          {l.depletionPersonalizado ? "Editar Depletion Allowance de " : "Personalizar Depletion Allowance para "}
                          {cliente.trim()}
                        </button>
                      )
                    ) : (
                      <p style={styles.helpTextSmall}>
                        Escribe el nombre del cliente arriba para poder personalizar su Depletion Allowance en este vino.
                      </p>
                    )}
                  </>
                )}
                {l.apoyoUnit > 0 && (
                  <div style={styles.listaRef}>
                    Apoyo a la cuenta: {money(l.apoyoUnit, moneda)}/botella × {l.cantBotellas} = {money(l.apoyoLinea, moneda)}
                    {" "}— se resta de tu ingreso, no del precio facturado al distribuidor
                  </div>
                )}
                {l.apoyoUnit > 0 && l.ocmRecuperadoLinea > 0 && (
                  <div style={styles.ocmRef}>
                    Margen posible vía OCM (recuperas {pct(ocmRecuperacion)} del apoyo, {money(l.ocmRecuperadoLinea, moneda)}):{" "}
                    <strong>{pct(l.margenPctOCM)}</strong>{" "}frente al {pct(l.margenPct)} real hasta que llegue la subvención
                  </div>
                )}
                {l.superaDepletion && (
                  <div style={styles.avisoMinimo}>
                    ⚠ El apoyo supera el Depletion Allowance máximo para {l.cajas} cajas de este vino
                    {" "}({money(l.depletionMaxPorBotella, "USD")}/botella).
                  </div>
                )}
                {l.coste == null && (
                  <div style={styles.costeDesconocido}>
                    Sin coste de producción registrado — el margen no se puede calcular para este vino.
                  </div>
                )}
                {l.bajoMinimo && (
                  <div style={styles.avisoMinimo}>
                    ⚠ Margen por debajo del mínimo de este vino ({pct(l.margenMinimo)}): estás en {pct(l.margenPct)}.
                  </div>
                )}

                <div style={styles.lineFoot}>
                  <span style={styles.mono}>{l.cantBotellas} botellas</span>
                  <span style={styles.mono}>coste {money(l.coste, moneda)}/ud</span>
                  <span style={styles.mono}>
                    {l.apoyoUnit > 0 ? "ingreso neto " : "ingreso "}{money(l.ingresoLinea, moneda)}
                  </span>
                  <span style={{ ...styles.mono, color: colorMargen(l.margenPct) }}>margen {pct(l.margenPct)}</span>
                </div>
                <div style={styles.gauge}>
                  <div
                    style={{
                      ...styles.gaugeFill,
                      width: `${Math.max(0, Math.min(100, (l.margenPct || 0) * 125))}%`,
                      background: colorMargen(l.margenPct),
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {computedLines.length > 0 && (
        <div style={styles.summaryCard}>
          <div style={styles.summaryTitle}>Resumen de la promoción · {origen === "usa" ? "Almacén USA" : "EXW Bodega"}</div>
          <SummaryRow label="Cajas totales" value={resumen.cajasTotales} />
          <SummaryRow label="Botellas totales" value={resumen.botellasTotales} />
          <SummaryRow label="Coste total" value={money(resumen.costeTotal, moneda)} />
          {resumen.apoyoTotal > 0 ? (
            <>
              <SummaryRow label="Facturado al distribuidor" value={money(resumen.ingresoFacturadoTotal, moneda)} />
              <SummaryRow label="Apoyo a cuentas" value={"− " + money(resumen.apoyoTotal, moneda)} />
              <SummaryRow label="Ingreso neto" value={money(resumen.ingresoTotal, moneda)} />
            </>
          ) : (
            <SummaryRow label="Ingreso total" value={money(resumen.ingresoTotal, moneda)} />
          )}
          <SummaryRow label="Beneficio" value={money(resumen.margenTotal, moneda)} />
          <SummaryRow label="Margen conjunto" value={pct(resumen.margenPct)} strong color={colorMargen(resumen.margenPct)} />
          {resumen.ocmRecuperadoTotal > 0 && (
            <SummaryRow
              label={`Margen posible vía OCM (+${money(resumen.ocmRecuperadoTotal, moneda)})`}
              value={pct(resumen.margenPctOCM)}
              strong
              color="#4B5842"
            />
          )}
          {resumen.hayCosteDesconocido && (
            <p style={styles.helpTextSmall}>
              Margen calculado solo con los vinos que tienen coste registrado — hay alguno sin dato de coste.
            </p>
          )}
          {resumen.vinosBajoMinimo.length > 0 && (
            <div style={styles.avisoMinimoResumen}>
              ⚠ {resumen.vinosBajoMinimo.length} vino{resumen.vinosBajoMinimo.length !== 1 ? "s" : ""} por debajo de su margen mínimo:{" "}
              {resumen.vinosBajoMinimo.map((l) => l.producto).join(", ")}.
            </div>
          )}

          <div style={styles.formRow}>
            <label style={styles.label}>Nota interna (opcional)</label>
            <textarea
              style={styles.textarea}
              rows={2}
              placeholder="condiciones, plazo de la oferta, forma de pago…"
              value={nota}
              onChange={(e) => setNota(e.target.value)}
            />
          </div>

          <div style={styles.actionsRow}>
            <button style={styles.secondaryBtn} onClick={nuevaPromo}>Vaciar</button>
            <button style={styles.primaryBtn} onClick={guardarPromo}>Guardar promoción</button>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryRow({ label, value, strong, color }) {
  return (
    <div style={styles.summaryRow}>
      <span style={styles.summaryLabel}>{label}</span>
      <span style={{ ...styles.summaryValue, ...(strong ? { fontSize: 20, color: color || "#3E1420" } : {}) }}>{value}</span>
    </div>
  );
}

/* ============================================================
   TAB: GUARDADAS
   ============================================================ */
function GuardadasTab({ saved, cargarPromo, borrarPromo }) {
  if (saved.length === 0) {
    return (
      <div style={styles.section}>
        <div style={styles.emptyState}>
          Aún no has guardado ninguna promoción. Cuando construyas una en la pestaña “Promoción”, pulsa
          “Guardar promoción” y aparecerá aquí.
        </div>
      </div>
    );
  }
  return (
    <div style={styles.section}>
      {saved.map(({ key, data }) => (
        <div key={key} style={styles.savedCard}>
          <div style={styles.savedHead}>
            <div>
              <div style={styles.cardTitle}>{data.cliente}</div>
              <div style={styles.cardSub}>
                {new Date(data.fecha).toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" })}
                {" · "}{data.origen === "bodega" ? "EXW Bodega" : "Almacén USA"}
                {" · "}{data.lines.length} vino{data.lines.length !== 1 ? "s" : ""} · {data.resumen.botellasTotales ?? data.resumen.unidades} botellas
              </div>
            </div>
            <span style={{ ...styles.mono, color: colorMargen(data.resumen.margenPct), fontWeight: 700 }}>
              {pct(data.resumen.margenPct)}
            </span>
          </div>
          {data.clientePctSobreMedia != null && (
            <div style={styles.clienteRef}>
              Representa el {data.clientePctSobreMedia.toLocaleString("es-ES", { maximumFractionDigits: 1 })}%
              {" "}de la compra media anual de este cliente ({euro(data.clienteMediaAnual)}/año)
              {data.clienteMargenMedio != null && (
                <> · margen histórico medio con este cliente: {pct(data.clienteMargenMedio)}</>
              )}
            </div>
          )}
          {data.clienteImpactoPuntos != null && (
            <div style={data.clienteImpactoPuntos > UMBRAL_IMPACTO_CLIENTE ? styles.avisoMinimo : styles.clienteRef}>
              {data.clienteImpactoPuntos > UMBRAL_IMPACTO_CLIENTE ? "⚠ " : ""}
              Rentabilidad anual con este cliente: {pct(data.clienteMargenMedio)} → {pct(data.clienteMargenBlend)}
              {" "}({data.clienteImpactoPuntos > 0 ? "-" : "+"}
              {Math.abs(data.clienteImpactoPuntos * 100).toLocaleString("es-ES", { maximumFractionDigits: 1 })} puntos)
            </div>
          )}
          {data.resumen.ocmRecuperadoTotal > 0 && (
            <div style={styles.ocmRef}>
              Margen posible vía OCM (recuperas {pct(data.ocmRecuperacion)} del apoyo, +{money(data.resumen.ocmRecuperadoTotal, data.moneda)}):{" "}
              <strong>{pct(data.resumen.margenPctOCM)}</strong>
            </div>
          )}
          {data.nota && <div style={styles.savedNote}>{data.nota}</div>}
          <div style={styles.actionsRow}>
            <button style={styles.secondaryBtn} onClick={() => borrarPromo(key)}>Eliminar</button>
            <button style={styles.primaryBtn} onClick={() => cargarPromo(data)}>Abrir</button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ============================================================
   UI helpers
   ============================================================ */
function TabButton({ label, active, onClick, icon, badge }) {
  return (
    <button onClick={onClick} style={{ ...styles.tabBtn, ...(active ? styles.tabBtnActive : {}) }}>
      <span style={styles.tabIcon}>{icon}</span>
      <span>{label}</span>
      {badge ? <span style={styles.tabBadge}>{badge}</span> : null}
    </button>
  );
}
function IconGrapes() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="8" cy="10" r="2.6" fill="currentColor" />
      <circle cx="13" cy="8" r="2.6" fill="currentColor" />
      <circle cx="8" cy="15" r="2.6" fill="currentColor" />
      <circle cx="13" cy="13" r="2.6" fill="currentColor" />
      <circle cx="16" cy="17" r="2.6" fill="currentColor" />
      <path d="M11 4c1-1.3 2.3-1.8 3.5-1.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function IconGlass() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M6 3h12l-1.4 8.4a4.6 4.6 0 0 1-9.2 0L6 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 15.5V21M8.5 21h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function IconBook() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M4 5.2c2-1 5-1.2 8 .3v13c-3-1.5-6-1.3-8-.3V5.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M20 5.2c-2-1-5-1.2-8 .3v13c3-1.5 6-1.3 8-.3V5.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ============================================================
   ESTILOS
   ============================================================ */
const styles = {
  app: { minHeight: "100vh", background: "#F6F1E7", color: "#2A1A1E", fontFamily: "'Iowan Old Style','Georgia',serif", display: "flex", flexDirection: "column", paddingBottom: 78 },
  header: { position: "relative", background: "linear-gradient(180deg,#4A1522,#3E1420)", color: "#F6E9D8", overflow: "hidden" },
  headerRows: { position: "absolute", inset: 0, opacity: 0.18, backgroundImage: "repeating-linear-gradient(115deg, transparent 0 18px, #B98A4B 18px 20px)" },
  headerInner: { position: "relative", padding: "22px 20px 18px" },
  headerEyebrow: { fontFamily: "system-ui,-apple-system,sans-serif", fontSize: 11, letterSpacing: "0.16em", color: "#C9A15A", fontWeight: 600, marginBottom: 4 },
  headerTitle: { fontSize: 26, fontWeight: 700, letterSpacing: "0.01em" },
  logoWrap: { marginBottom: 16 },
  logoWordmark: { fontFamily: "'Futura','Century Gothic',system-ui,sans-serif", fontSize: 22, fontWeight: 700, letterSpacing: "0.14em", color: "#F6E9D8" },
  logoTagline: { fontFamily: "Georgia,'Iowan Old Style',serif", fontStyle: "italic", fontWeight: 400, fontSize: 12.5, letterSpacing: "0.02em", color: "#C9A15A", marginTop: 2 },
  warnBar: { background: "#5B2A1E", color: "#F6E9D8", fontFamily: "system-ui,sans-serif", fontSize: 12.5, padding: "8px 16px", textAlign: "center" },
  main: { flex: 1, maxWidth: 560, width: "100%", margin: "0 auto" },
  section: { padding: "16px 16px 28px" },
  helpText: { fontFamily: "system-ui,sans-serif", fontSize: 13.5, lineHeight: 1.5, color: "#5A4640", background: "#EFE6D3", border: "1px solid #DFCDA6", borderRadius: 10, padding: "10px 12px", marginBottom: 16 },
  helpTextSmall: { fontFamily: "system-ui,sans-serif", fontSize: 12, color: "#8A7A6D", marginTop: 6, marginBottom: 0 },
  ineficienciaBox: { background: "#FFFDF9", border: "1px solid #E7DCC3", borderRadius: 12, padding: "12px 14px", marginBottom: 16 },
  ineficienciaHead: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 },
  switchBtn: { width: 42, height: 24, borderRadius: 999, border: "1px solid #DFCDA6", background: "#EFE6D3", padding: 2, cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center" },
  switchBtnOn: { background: "#6E1423", borderColor: "#6E1423" },
  switchDot: { width: 18, height: 18, borderRadius: "50%", background: "#fff", transition: "transform .15s ease", transform: "translateX(0)" },
  switchDotOn: { transform: "translateX(18px)" },
  badgeRotacion: { fontFamily: "system-ui,sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.03em", textTransform: "uppercase", color: "#6B7A5A", background: "#EEF1E8", border: "1px solid #D6DECB", borderRadius: 999, padding: "2px 7px", marginLeft: 8, verticalAlign: "middle" },
  origenRow: { display: "flex", gap: 8, flexWrap: "wrap" },
  origenPill: { flex: "1 1 auto", padding: "9px 10px", borderRadius: 10, border: "1px solid #DFCDA6", background: "#FFFDF9", fontFamily: "system-ui,sans-serif", fontWeight: 600, fontSize: 12.5, color: "#5A4640", cursor: "pointer", textAlign: "center" },
  origenPillActive: { background: "#3E1420", borderColor: "#3E1420", color: "#F6E9D8" },
  tipoCambioRow: { display: "flex", alignItems: "center", gap: 6, marginTop: 8 },
  tipoCambioLabel: { fontFamily: "system-ui,sans-serif", fontSize: 12.5, color: "#5A4640" },
  groupLabel: { fontFamily: "system-ui,sans-serif", fontSize: 11.5, letterSpacing: "0.14em", textTransform: "uppercase", color: "#8C2F39", fontWeight: 700, margin: "18px 2px 8px" },
  loading: { fontFamily: "system-ui,sans-serif", textAlign: "center", padding: "60px 20px", color: "#8C2F39" },

  card: { background: "#FFFDF9", border: "1px solid #E7DCC3", borderRadius: 12, marginBottom: 8, overflow: "hidden" },
  cardHead: { width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", background: "none", border: "none", textAlign: "left", cursor: "pointer", fontFamily: "inherit" },
  cardTitle: { fontSize: 15.5, fontWeight: 700, color: "#3E1420" },
  cardSub: { fontFamily: "system-ui,sans-serif", fontSize: 12.5, color: "#7A6A5D", marginTop: 2 },
  chevron: { color: "#B98A4B", fontSize: 20, transition: "transform .15s ease" },
  mono: { fontFamily: "ui-monospace,'SF Mono',Menlo,monospace" },

  vintageGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(96px,1fr))", gap: 8, padding: "0 14px 14px" },
  margenMinimoRow: { padding: "0 14px 12px" },
  margenMinimoInputRow: { display: "flex", alignItems: "center", gap: 8, marginTop: 5 },
  vintageChip: { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 2, padding: "8px 10px", borderRadius: 9, border: "1px solid #DFCDA6", background: "#F6F1E7", cursor: "pointer", fontFamily: "system-ui,sans-serif", fontSize: 13, color: "#4A3B33", width: "100%" },
  vintageChipActive: { background: "#6E1423", borderColor: "#6E1423", color: "#F6E9D8" },
  vintageChipCost: { fontFamily: "ui-monospace,monospace", fontSize: 11.5, opacity: 0.85 },
  vintageChipWrap: { position: "relative" },
  vintageChipDelete: { position: "absolute", top: -6, right: -6, width: 18, height: 18, borderRadius: "50%", border: "1px solid #DFCDA6", background: "#FFFDF9", color: "#A6493B", fontSize: 10, lineHeight: 1, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 },
  addAnadaBox: { padding: "0 14px 14px" },
  addLineBtnSmall: { width: "100%", padding: "9px", borderRadius: 9, border: "1.5px dashed #8C2F39", background: "none", color: "#8C2F39", fontFamily: "system-ui,sans-serif", fontWeight: 600, fontSize: 12.5, cursor: "pointer" },
  totalCalculado: { padding: "7px 6px", borderRadius: 7, border: "1px solid #DFCDA6", background: "#EFE6D3", fontFamily: "ui-monospace,monospace", fontSize: 13, color: "#3E1420" },

  formRow: { marginBottom: 14 },
  label: { display: "block", fontFamily: "system-ui,sans-serif", fontSize: 12, fontWeight: 600, color: "#5A4640", marginBottom: 6 },
  input: { width: "100%", boxSizing: "border-box", padding: "10px 12px", borderRadius: 9, border: "1px solid #DFCDA6", background: "#FFFDF9", fontFamily: "system-ui,sans-serif", fontSize: 14.5, color: "#2A1A1E" },
  textarea: { width: "100%", boxSizing: "border-box", padding: "10px 12px", borderRadius: 9, border: "1px solid #DFCDA6", background: "#FFFDF9", fontFamily: "system-ui,sans-serif", fontSize: 13.5, color: "#2A1A1E", resize: "vertical" },

  marginBar: { marginBottom: 14 },
  marginOptions: { display: "flex", gap: 6, flexWrap: "wrap" },
  marginPill: { padding: "7px 12px", borderRadius: 999, border: "1px solid #DFCDA6", background: "#FFFDF9", fontFamily: "ui-monospace,monospace", fontSize: 13, cursor: "pointer", color: "#5A4640" },
  marginPillActive: { background: "#B98A4B", borderColor: "#B98A4B", color: "#fff" },
  marginApply: { marginLeft: "auto", padding: "7px 12px", borderRadius: 999, border: "1px dashed #B98A4B", background: "none", fontFamily: "system-ui,sans-serif", fontSize: 12.5, color: "#8C2F39", cursor: "pointer" },
  marginApplyUSA: { marginTop: 8, width: "100%", padding: "8px 12px", borderRadius: 9, border: "1px solid #6E1423", background: "#FBF1EC", fontFamily: "system-ui,sans-serif", fontSize: 12.5, fontWeight: 600, color: "#6E1423", cursor: "pointer" },

  addLineBtn: { width: "100%", padding: "12px", borderRadius: 11, border: "1.5px dashed #8C2F39", background: "#FBF6EC", color: "#8C2F39", fontFamily: "system-ui,sans-serif", fontWeight: 700, fontSize: 14, cursor: "pointer", marginBottom: 14 },
  pickerBox: { background: "#FFFDF9", border: "1px solid #E7DCC3", borderRadius: 12, marginBottom: 14, overflow: "hidden" },
  pickerScroll: { maxHeight: 340, overflowY: "auto" },
  pickerItem: { borderBottom: "1px solid #EFE6D3" },
  pickerCheckRow: { width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", border: "none", background: "none", textAlign: "left", cursor: "pointer", fontFamily: "system-ui,sans-serif", fontSize: 14, color: "#2A1A1E" },
  pickerCheck: { width: 20, height: 20, borderRadius: 6, border: "1.5px solid #DFCDA6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#fff", flexShrink: 0 },
  pickerCheckActive: { background: "#6E1423", borderColor: "#6E1423" },
  pickerName: { flex: 1 },
  pickerVintage: { fontFamily: "ui-monospace,monospace", color: "#B98A4B", fontSize: 13 },
  pickerCajasRow: { display: "flex", alignItems: "center", gap: 8, padding: "0 14px 12px 44px" },
  numInputSmall: { width: 70, padding: "6px 8px", borderRadius: 7, border: "1px solid #DFCDA6", background: "#F6F1E7", fontFamily: "ui-monospace,monospace", fontSize: 13 },
  usarMaximoBtn: { marginTop: 4, padding: "3px 6px", borderRadius: 6, border: "1px dashed #B98A4B", background: "none", fontFamily: "system-ui,sans-serif", fontSize: 10.5, color: "#8C2F39", cursor: "pointer", alignSelf: "flex-start" },
  depletionEditorBox: { background: "#FFFDF9", border: "1px solid #E7DCC3", borderRadius: 9, padding: 10, marginBottom: 8 },
  depletionEditorRow: { display: "flex", alignItems: "center", gap: 6, marginBottom: 6, flexWrap: "wrap" },
  pickerFooter: { display: "flex", gap: 8, padding: 12, borderTop: "1px solid #EFE6D3" },
  pickerCancel: { flex: 1, padding: "11px", borderRadius: 10, border: "1px solid #DFCDA6", background: "none", color: "#8C2F39", fontFamily: "system-ui,sans-serif", fontSize: 13.5, cursor: "pointer" },

  emptyState: { fontFamily: "system-ui,sans-serif", fontSize: 13.5, color: "#8A7A6D", textAlign: "center", padding: "28px 14px", border: "1px dashed #DFCDA6", borderRadius: 12 },

  linesWrap: { display: "flex", flexDirection: "column", gap: 10 },
  lineCard: { background: "#FFFDF9", border: "1px solid #E7DCC3", borderRadius: 12, padding: 12 },
  lineHead: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  lineTitle: { fontSize: 15, fontWeight: 700, color: "#3E1420" },
  lineRemove: { border: "none", background: "none", color: "#B08D57", fontSize: 15, cursor: "pointer", padding: 4 },
  lineGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1.3fr", gap: 8, marginBottom: 8 },
  lineGrid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 },
  field: { display: "flex", flexDirection: "column", gap: 3 },
  fieldLabel: { fontFamily: "system-ui,sans-serif", fontSize: 10.5, color: "#8A7A6D", textTransform: "uppercase", letterSpacing: "0.05em" },
  select: { padding: "7px 6px", borderRadius: 7, border: "1px solid #DFCDA6", background: "#F6F1E7", fontFamily: "ui-monospace,monospace", fontSize: 13 },
  numInput: { padding: "7px 6px", borderRadius: 7, border: "1px solid #DFCDA6", background: "#F6F1E7", fontFamily: "ui-monospace,monospace", fontSize: 13 },
  lineFoot: { display: "flex", justifyContent: "space-between", fontSize: 12, color: "#5A4640", marginBottom: 6, flexWrap: "wrap", gap: 4 },
  listaRef: { fontFamily: "system-ui,sans-serif", fontSize: 11.5, color: "#B08D57", marginBottom: 6 },
  ocmRef: { fontFamily: "system-ui,sans-serif", fontSize: 11.5, color: "#4B5842", background: "#EEF1E8", border: "1px solid #D6DECB", borderRadius: 7, padding: "5px 8px", marginBottom: 6 },
  clienteRef: { fontFamily: "system-ui,sans-serif", fontSize: 12.5, color: "#5A4640", background: "#EFE6D3", border: "1px solid #DFCDA6", borderRadius: 9, padding: "8px 10px", marginTop: 8, lineHeight: 1.5 },
  costeDesconocido: { fontFamily: "system-ui,sans-serif", fontSize: 11.5, color: "#A6493B", background: "#FBF1EC", border: "1px solid #E7C9BE", borderRadius: 7, padding: "5px 8px", marginBottom: 6 },
  avisoMinimo: { fontFamily: "system-ui,sans-serif", fontSize: 11.5, fontWeight: 600, color: "#fff", background: "#A6493B", borderRadius: 7, padding: "6px 8px", marginBottom: 6 },
  avisoMinimoResumen: { fontFamily: "system-ui,sans-serif", fontSize: 12.5, fontWeight: 600, color: "#F6E9D8", background: "#8C2F39", borderRadius: 9, padding: "8px 10px", marginTop: 10 },
  gauge: { height: 6, borderRadius: 999, background: "#EFE6D3", overflow: "hidden" },
  gaugeFill: { height: "100%", borderRadius: 999, transition: "width .2s ease" },

  summaryCard: { marginTop: 18, background: "#3E1420", color: "#F6E9D8", borderRadius: 14, padding: 16 },
  summaryTitle: { fontFamily: "system-ui,sans-serif", fontSize: 11.5, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C9A15A", fontWeight: 700, marginBottom: 10 },
  summaryRow: { display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "5px 0", borderBottom: "1px solid rgba(246,233,216,0.12)" },
  summaryLabel: { fontFamily: "system-ui,sans-serif", fontSize: 13, color: "#D9C4B4" },
  summaryValue: { fontFamily: "ui-monospace,monospace", fontSize: 15, fontWeight: 600 },
  actionsRow: { display: "flex", gap: 8, marginTop: 14 },
  primaryBtn: { flex: 1, padding: "11px", borderRadius: 10, border: "none", background: "#C9A15A", color: "#3E1420", fontFamily: "system-ui,sans-serif", fontWeight: 700, fontSize: 14, cursor: "pointer" },
  secondaryBtn: { flex: 1, padding: "11px", borderRadius: 10, border: "1px solid rgba(246,233,216,0.3)", background: "none", color: "#F6E9D8", fontFamily: "system-ui,sans-serif", fontWeight: 600, fontSize: 14, cursor: "pointer" },

  savedCard: { background: "#FFFDF9", border: "1px solid #E7DCC3", borderRadius: 12, padding: 14, marginBottom: 10 },
  savedHead: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" },
  savedNote: { fontFamily: "system-ui,sans-serif", fontSize: 12.5, color: "#7A6A5D", marginTop: 8, fontStyle: "italic" },

  toast: { position: "fixed", left: "50%", bottom: 90, transform: "translateX(-50%)", background: "#2A1A1E", color: "#F6E9D8", padding: "9px 16px", borderRadius: 999, fontFamily: "system-ui,sans-serif", fontSize: 12.5, boxShadow: "0 6px 18px rgba(0,0,0,0.25)", zIndex: 20 },

  tabbar: { position: "fixed", bottom: 0, left: 0, right: 0, display: "flex", background: "#FFFDF9", borderTop: "1px solid #E7DCC3", paddingBottom: "env(safe-area-inset-bottom)", zIndex: 10 },
  tabBtn: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "10px 0 8px", border: "none", background: "none", color: "#A99584", fontFamily: "system-ui,sans-serif", fontSize: 11, cursor: "pointer", position: "relative" },
  tabBtnActive: { color: "#8C2F39" },
  tabIcon: { display: "flex" },
  tabBadge: { position: "absolute", top: 4, right: "28%", background: "#8C2F39", color: "#fff", fontSize: 9.5, borderRadius: 999, minWidth: 15, height: 15, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 3px" },
};

const CSS = `
  * { box-sizing: border-box; }
  button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {
    outline: 2px solid #B98A4B; outline-offset: 1px;
  }
  input[type=number]::-webkit-inner-spin-button { opacity: 1; }
  @media (prefers-reduced-motion: reduce) {
    * { transition: none !important; }
  }
`;
