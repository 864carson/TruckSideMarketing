/**
 * Spanish names and descriptions for kit/data/plan-features.json, keyed by feature key.
 * Names are the app's own (packages/i18n/src/messages/shared/features.ts in the app repo);
 * descriptions are translated from plan-features.json. When the kit data gains a feature,
 * add it here: a missing one shows in English and warns at build time.
 */
export const planFeaturesEs: Record<string, { name: string; description: string }> = {
  basic_estimator: {
    name: 'Cotizador de drenaje',
    description: 'Cotizaciones con líneas de zanja, tubo, grava, tela y pendiente/caída.',
  },
  google_review_requests: {
    name: 'Solicitudes automáticas de reseñas en Google',
    description: 'Envíe al cliente por mensaje un enlace a su página de reseñas de Google al terminar cada proyecto (se activa en Configuración con su enlace de reseñas).',
  },
  material_takeoffs: {
    name: 'Cálculo de materiales',
    description: 'El tubo, las toneladas de grava y la tela filtrante, calculados según el tramo.',
  },
  text_invoicing: {
    name: 'Cotizaciones digitales y facturas por mensaje',
    description: 'Envíe cotizaciones y facturas finales por mensaje, con una página para aprobar y pagar.',
  },
  '50_percent_deposits': {
    name: 'Depósitos pagados por mensaje',
    description: 'Cobre un depósito con tarjeta (50% por defecto) cuando el cliente aprueba.',
  },
  single_route: {
    name: 'Tablero de agenda y rutas del día',
    description: 'Tablero de agenda semanal, cuadrillas y rutas del día que puede reordenar a mano.',
  },
  crm_import: {
    name: 'Importación desde su CRM con un toque',
    description:
      'Traiga sus clientes desde Yardbook, Jobber, QuickBooks, GorillaDesk o una hoja de cálculo (dentro del límite de clientes).',
  },
  multi_seat_access: {
    name: 'Puestos para el equipo',
    description: 'Más de una persona en la cuenta: 2 puestos en Solo Founder, 5 en Crew Pro y más a $10/mes.',
  },
  minimum_charge_floor: {
    name: 'Cargo mínimo de $350',
    description: 'Las reparaciones pequeñas que no se repiten suben al cargo mínimo por traslado.',
  },
  photo_change_orders: {
    name: 'Órdenes de cambio con foto (Escudo contra trabajo extra)',
    description: 'Envíe al cliente por mensaje una orden de cambio con foto por raíces o roca, y reciba su aprobación con un toque.',
  },
  pre_work_site_log: {
    name: 'Registro de fotos previas y del 811',
    description: 'Fotos de cómo estaba la propiedad y registro de las marcas del 811, con el reporte para el cliente.',
  },
  profitability_timer: {
    name: 'Rentabilidad por trabajo',
    description: 'Cronómetro, indicadores de $/h, tarifa por hora objetivo y la tarjeta de trabajos bajo el objetivo.',
  },
  rain_batch_shift: {
    name: 'Reprogramación por lluvia con un toque',
    description: 'Mueva la ruta de todo un día a otra fecha por lluvia y avise por mensaje a cada cliente.',
  },
  quickbooks_sync: {
    name: 'Sincronización con QuickBooks Online',
    description: 'Los pagos se registran en QuickBooks como asientos contables, con los depósitos de Stripe agrupados.',
  },
  customer_schedule_updates: {
    name: 'Avisos automáticos de la agenda',
    description:
      'Mensajes desde la reserva hasta el inicio: que el trabajo sigue en la agenda más o menos cada semana, la lista para preparar el sitio una semana antes, la confirmación 48 horas antes con el pronóstico y el aviso "En camino" de la cuadrilla con la hora estimada de llegada.',
  },
  estimate_follow_ups: {
    name: 'Mensajes automáticos de seguimiento de cotizaciones',
    description: 'Recordatorios por mensaje 48 horas y 5 días después de enviar una cotización, hasta que el cliente responda.',
  },
  job_costing: {
    name: 'Costeo del trabajo y mano de obra cotizada vs. real',
    description: 'Los costos estimados de un trabajo contra lo que se gastó, y las horas de mano de obra cotizadas contra las reales.',
  },
  card_on_file: {
    name: 'Tarjeta guardada',
    description: 'Envíe al cliente un enlace para guardar su tarjeta, y cóbrele las visitas recurrentes.',
  },
  prepay_plans: {
    name: 'Planes de temporada prepagados',
    description: 'Venda por adelantado una temporada de visitas, con descuento.',
  },
  crew_enforcement_gate: {
    name: 'Registro previo obligatorio para el equipo',
    description: 'La cuadrilla no puede empezar un trabajo hasta registrar las marcas del 811 y las fotos previas a excavar.',
  },
  role_based_permissions: {
    name: 'Permisos personalizados por rol para el equipo',
    description:
      'Cambie lo que cada rol puede hacer y ver. Los costos están ocultos para la cuadrilla en todos los planes; personalizar los roles viene con Crew Pro.',
  },
  route_optimization: {
    name: 'Optimización de rutas con un toque',
    description: 'Reordene el día de una cuadrilla en la ruta más rápida, con tiempos de manejo actualizados.',
  },
  production_kickoff: {
    name: 'Lista de arranque de producción',
    description:
      'El centro entre la oficina y el campo cuando se aprueba una cotización: contrato, calendario de pagos, permisos, equipo, materiales y plano del sitio.',
  },
  schedule_history: {
    name: 'Historial de cambios de la agenda',
    description: 'Quién programó, movió, reordenó o fijó cada parada, y cuándo.',
  },
  rate_audit: {
    name: 'Auditoría de tarifas y reportes de clientes no rentables',
    description: 'Qué cuentas recurrentes ganan menos que su tarifa por hora objetivo, y qué conviene subir de precio o dejar.',
  },
  emergency_callouts: {
    name: 'Llamadas de emergencia',
    description:
      'Libere el resto del día de una cuadrilla en dos toques cuando una emergencia la saca de su ruta, y envíe a esos clientes su propio mensaje de emergencia.',
  },
  quickbooks_net_sync: {
    name: 'Sincronización bidireccional con QuickBooks',
    description:
      'Clientes, lista de precios, facturas y pagos iguales en ambos sentidos con QuickBooks Online, registrados como facturas y pagos.',
  },
};
