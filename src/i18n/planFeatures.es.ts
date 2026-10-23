/**
 * Spanish names and descriptions for the plan features in kit/data/plan-features.json, by key.
 * Keep them to the same facts as the English. src/lib/plans.ts throws at build time when a
 * built feature has no Spanish here, so a new one can't ship English-only on a Spanish page.
 */
export const planFeaturesEs: Record<string, { name: string; description: string }> = {
  basic_estimator: { name: 'Cotizador de drenaje', description: 'Cotizaciones con zanja, tubo, grava, tela y pendiente.' },
  material_takeoffs: { name: 'Cálculo de materiales', description: 'Tubo, toneladas de grava y tela filtrante calculados a partir del tramo.' },
  text_invoicing: { name: 'Cotizaciones digitales y facturas por texto', description: 'Envíe cotizaciones y facturas finales por texto, con una página para aprobar y pagar.' },
  '50_percent_deposits': { name: 'Depósitos por texto', description: 'Cobre un depósito (50% por defecto) con tarjeta cuando el cliente aprueba.' },
  single_route: { name: 'Tablero de horarios y rutas del día', description: 'Tablero semanal, equipos y rutas del día que usted ordena a mano.' },
  crm_import: { name: 'Importación de clientes en 1 toque', description: 'Traiga sus clientes desde Yardbook, Jobber, QuickBooks, GorillaDesk o una hoja de cálculo (dentro del límite de clientes).' },
  multi_seat_access: { name: 'Usuarios del equipo', description: 'Más de una persona en la cuenta: 2 usuarios en Solo Founder, 5 en Crew Pro, más por $10/mes.' },
  minimum_charge_floor: { name: 'Cargo mínimo de $350', description: 'Las reparaciones pequeñas que no se repiten suben al mínimo de movilización.' },
  photo_change_orders: { name: 'Órdenes de cambio con foto', description: 'Envíe al cliente una orden de cambio con foto por raíces o roca, y él la aprueba con un toque.' },
  pre_work_site_log: { name: 'Fotos previas y registro del 811', description: 'Fotos de la propiedad antes del trabajo y registro de marcas del 811, con el informe para el dueño de la casa.' },
  profitability_timer: { name: 'Rentabilidad por trabajo', description: 'Cronómetro por parada, insignias de $/h, tarifa por hora objetivo y la tarjeta de trabajos por debajo del objetivo.' },
  rain_batch_shift: { name: 'Reprogramar por lluvia en 1 toque', description: 'Mueva la ruta de todo un día a una fecha de lluvia y avise por texto a cada cliente.' },
  quickbooks_sync: { name: 'Sincronización con QuickBooks Online', description: 'Pagos registrados en QuickBooks como asientos de diario, con los depósitos de cada pago de Stripe agrupados.' },
  customer_schedule_updates: { name: 'Avisos automáticos de horario', description: 'Textos desde la reserva hasta el inicio: "sigue en el calendario" cada semana más o menos, la lista de preparación una semana antes, la confirmación de 48 horas con el pronóstico, y el "voy en camino" del equipo con la hora estimada.' },
  estimate_follow_ups: { name: 'Seguimiento automático de cotizaciones', description: 'Textos de recordatorio 48 horas y 5 días después de enviar una cotización, hasta que el cliente responde.' },
  job_costing: { name: 'Costos del trabajo y mano de obra cotizada contra real', description: 'Los costos estimados de un trabajo contra lo gastado, y las horas cotizadas contra las reales.' },
  card_on_file: { name: 'Tarjeta guardada', description: 'Envíe al cliente un enlace para guardar una tarjeta, y cóbrela en cada visita.' },
  prepay_plans: { name: 'Planes de temporada prepagados', description: 'Venda una temporada de visitas por adelantado, con descuento.' },
  crew_enforcement_gate: { name: 'Registro previo obligatorio para el equipo', description: 'El equipo no puede empezar un trabajo hasta registrar las marcas del 811 y las fotos previas.' },
  role_based_permissions: { name: 'Permisos por rol', description: 'Cambie lo que cada rol puede hacer y ver. Los costos están ocultos para el equipo en todos los planes; personalizar los roles es de Crew Pro.' },
  route_optimization: { name: 'Optimizar la ruta en 1 toque', description: 'Ordene el día de un equipo en la ruta más rápida con tiempos de manejo reales.' },
  production_kickoff: { name: 'Lista de arranque de obra', description: 'El centro entre la oficina y el campo cuando se aprueba una cotización: contrato, calendario de pagos, permisos, equipo, materiales y plano del sitio.' },
  schedule_history: { name: 'Historial del calendario', description: 'Quién programó, movió, reordenó o fijó cada parada, y cuándo.' },
  rate_audit: { name: 'Auditoría de tarifas y clientes que no rinden', description: 'Qué cuentas recurrentes ganan menos que su tarifa por hora objetivo, y qué subir de precio o dejar.' },
  quickbooks_net_sync: { name: 'Sincronización de QuickBooks en ambos sentidos', description: 'Clientes, lista de precios, facturas y pagos al día en ambos sentidos con QuickBooks Online, registrados como facturas y pagos.' },
};
