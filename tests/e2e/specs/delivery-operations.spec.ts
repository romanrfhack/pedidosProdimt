import { expect, test, type Page } from '@playwright/test';
import { deliveryDate, deliveryFixture, deliveryTripId, partialAssignmentId, secondDeliveryTripId } from '../delivery-fixture';

type Fixture = ReturnType<typeof deliveryFixture>;
const api = 'http://127.0.0.1:5088';
const activeDialog = (page: Page) => page.getByRole('dialog');
const partialCustomer = 'Cliente Reparto Uno';
const compositeCustomer = 'Cliente Compuesto';
const stage = (page: Page, label: string) => page.getByRole('button', { name: label, exact: true });
const customerRow = (page: Page, customer: string) => page.getByTestId('delivery-customer')
  .filter({ has: page.getByRole('button', { name: customer, exact: true }) });
const partialStop = (page: Page) => customerRow(page, partialCustomer).getByTestId('delivery-stop');
const customerAction = (page: Page, customer: string, label: string) => customerRow(page, customer)
  .getByRole('button', { name: `${label} para ${customer}`, exact: true });

async function expandCustomer(page: Page, customer: string) {
  const row = customerRow(page, customer);
  const toggle = row.getByRole('button', { name: customer, exact: true });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  return row;
}

async function board(page: Page, state: Fixture, admin = false) {
  await state.install(page);
  await page.goto('/admin/login');
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Salir', exact: true })).toBeVisible();
  await expect(page).toHaveURL(admin ? /\/admin\/reparto(?:\?|$)/ : /\/reparto(?:\?|$)/);
  await page.goto(`${admin ? '/admin/reparto' : '/reparto'}?date=${deliveryDate}`);
  await expect(page.getByTestId('delivery-page')).toBeVisible();
}

async function openDelivery(page: Page, customer = partialCustomer) {
  await page.getByRole('button', { name: `Ver entrega de ${customer}`, exact: true }).click();
  return activeDialog(page);
}

const partialQuantity = (page: Page) => activeDialog(page).getByLabel('Cantidad entregada de Tortilla demo, pedido 1', { exact: true });
const confirmDelivery = (page: Page) => activeDialog(page).getByRole('button', { name: 'Confirmar entrega total', exact: true });

async function depart(page: Page) {
  await stage(page, 'Iniciar recorrido').click();
  await stage(page, 'Confirmar salida').click();
  await expect(page.getByRole('region', { name: 'Clientes en ruta' })).toBeVisible();
}

test.beforeEach(async ({ request }) => { await request.post(`${api}/__test/reset`); });

test('bloquea Entrega hasta iniciar y conserva la custodia al surtir parcialmente', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.setFixedTime(new Date(deliveryDate + 'T15:00:00Z'));
  const state = deliveryFixture();
  state.dashboard.operationalDate = true;
  state.trip.assignments = state.trip.assignments.slice(0, 1);
  await board(page, state);
  await expect(stage(page, 'Conteo')).toBeEnabled();
  await expect(stage(page, 'Carga')).toBeEnabled();
  await expect(stage(page, 'Entrega')).toBeDisabled();
  await expect(stage(page, 'Entrega')).toContainText('1');
  await expect(page.getByText('Inicia el recorrido para registrar entregas.')).toBeVisible();
  await expect(customerRow(page, partialCustomer)).toHaveCount(0);

  await stage(page, 'Todas las paradas').click();
  const row = await expandCustomer(page, partialCustomer);
  await expect(row.getByRole('button', { name: /Registrar devolución/ })).toBeVisible();
  await expect(row.getByRole('button', { name: /Registrar entrega|Ver entrega/ })).toHaveCount(0);
  await stage(page, 'Iniciar recorrido').click();
  await stage(page, 'Cancelar').click();
  await stage(page, 'Paradas').click();
  await expect(stage(page, 'Entrega')).toBeDisabled();
  expect(state.writes).toHaveLength(0);
  await depart(page);

  const dialog = await openDelivery(page);
  await expect(partialQuantity(page)).toHaveValue('25');
  await partialQuantity(page).fill('20');
  await confirmDelivery(page).click();
  await expect(dialog.getByRole('alert')).toContainText(/motivo|diferencia/i);
  expect(state.writes).toHaveLength(1);
  await dialog.getByLabel('Motivo de la diferencia', { exact: true }).fill('El cliente recibió menos.');
  await confirmDelivery(page).click();
  await expect(dialog).toHaveCount(0);
  expect(state.writes).toHaveLength(2);
  expect(state.writes[1].path).toBe(`/api/delivery/trips/${deliveryTripId}/customers/customer-delivery-one/deliver`);
  expect(state.writes[1].body).toMatchObject({
    lines: [{ assignmentId: partialAssignmentId, quantity: 20, expectedVersion: 1, expectedOrderVersion: 1 }],
    reason: 'El cliente recibió menos.'
  });
  expect(state.trip.assignments[0]).toMatchObject({
    requestedQuantity: 50, loadedQuantity: 25, deliveredQuantity: 20, pendingQuantity: 30, custodyQuantity: 5
  });
  expect(state.orders[0].lines[0].availableQuantity).toBe(25);
  const stop = page.getByTestId('delivery-customer').filter({ hasText: partialCustomer });
  await stop.getByText('Detalle del pedido', { exact: true }).click();
  await expect(stop).toContainText('Pedido 50 kg · Entregado 20 kg');
  await page.getByText('Opciones de la vuelta', { exact: true }).click();
  await page.getByRole('combobox', { name: 'Ruta y vuelta', exact: true }).selectOption(secondDeliveryTripId);
  await expect(stage(page, 'Entrega')).toBeDisabled();
});

test('conteo y carga compactos registran sólo las partidas seleccionadas con sus unidades', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 });
  const state = deliveryFixture();
  state.orders[1].lines[1].unitCode = 'piece';
  state.trip.assignments[2].unitCode = 'piece';
  await board(page, state);

  const row = customerRow(page, compositeCustomer);
  await expect(row.getByText('10 kg · 2 piezas', { exact: true })).toBeVisible();
  await expandCustomer(page, compositeCustomer);
  const a = row.getByRole('checkbox', { name: 'Producto A', exact: true });
  const b = row.getByRole('checkbox', { name: 'Producto B', exact: true });
  const count = customerAction(page, compositeCustomer, 'Registrar conteo');
  const load = customerAction(page, compositeCustomer, 'Confirmar carga');
  await expect(count).toHaveCount(1);
  await expect(a).toBeChecked();
  await expect(b).toBeChecked();
  await a.uncheck();
  await b.uncheck();
  await expect(count).toBeDisabled();
  await a.check();
  await count.click();
  await expect(a).toHaveCount(0);
  await expect(b).not.toBeChecked();
  await expect(count).toBeDisabled();
  await expect(activeDialog(page)).toHaveCount(0);
  expect(state.writes.map(item => item.body.quantity)).toEqual([10]);
  await b.check();
  await count.click();
  await expect(row).toHaveCount(0);
  const counted = state.trip.assignments.filter((item: any) => item.customerName === 'Cliente Compuesto');
  expect(counted.map((item: any) => item.requestedQuantity)).toEqual([10, 2]);
  expect(counted.map((item: any) => item.countedQuantity)).toEqual([10, 2]);
  expect(state.writes.map(item => item.body.quantity)).toEqual([10, 2]);
  expect(state.writes[0].path).not.toEqual(state.writes[1].path);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.setViewportSize({ width: 1440, height: 900 });
  await stage(page, 'Carga').click();
  await expect(stage(page, 'Carga')).toHaveAttribute('aria-pressed', 'true');
  await expandCustomer(page, compositeCustomer);
  await expect(load).toHaveCount(1);
  await expect(a).toBeChecked();
  await expect(b).toBeChecked();
  const loadingLine = row.getByTestId('delivery-line').filter({ has: page.getByRole('checkbox', { name: 'Producto A', exact: true }) });
  const details = loadingLine.locator('summary');
  const ordered = loadingLine.getByText('Pedido vigente', { exact: true });
  await expect(details).toHaveAttribute('aria-label', 'Detalle de Producto A');
  await expect(ordered).toBeHidden();
  await details.click();
  await expect(ordered).toBeVisible();
  await expect(loadingLine.getByText('Asignado a esta vuelta', { exact: true })).toBeVisible();
  await details.click();
  await expect(ordered).toBeHidden();
  await b.uncheck();
  await load.click();
  await expect(a).toHaveCount(0);
  await expect(b).not.toBeChecked();
  expect(counted.map((item: any) => item.loadedQuantity)).toEqual([10, null]);
  expect(state.writes.map(item => item.body.quantity)).toEqual([10, 2, 10]);
  await b.check();
  await load.click();
  await expect(row).toHaveCount(0);
  expect(counted.map((item: any) => item.loadedQuantity)).toEqual([10, 2]);
  expect(state.writes.map(item => item.body.quantity)).toEqual([10, 2, 10, 2]);
});

test('un único conteo registra todas las partidas planeadas con la versión vigente de la vuelta', async ({ page }) => {
  const state = deliveryFixture();
  const plannedCustomer = 'Cliente Planeado';
  const plannedOrder = {
    ...state.orders[0], orderId: '53000000-0000-0000-0000-000000000003', customerId: 'customer-delivery-planned',
    customerName: plannedCustomer, sequenceNumber: 3, routeStopOrder: 3,
    lines: [
      { orderLineId: '54000000-0000-0000-0000-000000000004', productId: 'planned-a', productName: 'Tortilla planeada',
        unitCode: 'piece', requestedQuantity: 6, deliveredQuantity: 0, reservedQuantity: 0, availableQuantity: 6 },
      { orderLineId: '54000000-0000-0000-0000-000000000005', productId: 'planned-b', productName: 'Otro producto planeado',
        unitCode: 'kg', requestedQuantity: 4, deliveredQuantity: 0, reservedQuantity: 0, availableQuantity: 4 }
    ]
  };
  state.orders.push(plannedOrder);
  state.trip.plannedOrders = [{ ...plannedOrder, lines: [...plannedOrder.lines] }];
  await board(page, state);
  const row = await expandCustomer(page, plannedCustomer);
  await expect(row.getByRole('checkbox', { name: 'Tortilla planeada', exact: true })).toBeChecked();
  await expect(row.getByRole('checkbox', { name: 'Otro producto planeado', exact: true })).toBeChecked();
  const firstLine = row.getByTestId('delivery-planned-line')
    .filter({ has: page.getByRole('checkbox', { name: 'Tortilla planeada', exact: true }) });
  await firstLine.getByText('Detalle', { exact: true }).click();
  await firstLine.getByRole('button', { name: 'Ajustar cantidad', exact: true }).click();
  const dialog = activeDialog(page);
  await expect(dialog.getByLabel('Cantidad (piezas)', { exact: true })).toHaveValue('6');
  await expect(dialog.getByText('Pedido vigente 6 piezas · Disponible para contar 6 piezas', { exact: true })).toBeVisible();
  await dialog.getByRole('button', { name: 'Cerrar', exact: true }).click();
  expect(state.writes).toHaveLength(0);
  await customerAction(page, plannedCustomer, 'Registrar conteo').click();
  await expect(row).toHaveCount(0);
  expect(state.writes.map(item => item.body.quantity)).toEqual([6, 4]);
  expect(state.writes.map(item => item.body.expectedTripVersion)).toEqual([1, 2]);
  expect(new Set(state.writes.map(item => item.body.operationId)).size).toBe(2);
  expect(state.trip.assignments.filter((item: any) => item.orderId === plannedOrder.orderId)
    .map((item: any) => [item.countedQuantity, item.unitCode])).toEqual([[6, 'piece'], [4, 'kg']]);
  await stage(page, 'Carga').click();
  await expandCustomer(page, plannedCustomer);
  await customerAction(page, plannedCustomer, 'Confirmar carga').click();
  await expect(row).toHaveCount(0);
  expect(state.writes.map(item => item.body.quantity)).toEqual([6, 4, 6, 4]);
});

test('un pedido modificado exige revisar la partida antes de registrar su conteo', async ({ page }) => {
  const state = deliveryFixture();
  state.orders[1].orderVersion = 2;
  state.trip.assignments[1].currentOrderVersion = 2;
  const changed = state.trip.assignments[2];
  changed.currentOrderVersion = 2;
  changed.hasOrderChanges = true;
  await board(page, state);
  const row = await expandCustomer(page, compositeCustomer);
  const checkbox = page.getByRole('checkbox', { name: 'Producto B', exact: true });
  await expect(checkbox).toBeDisabled();
  await expect(checkbox).not.toBeChecked();
  const count = customerAction(page, compositeCustomer, 'Registrar conteo');
  await count.click();
  await expect(row.getByRole('checkbox', { name: 'Producto A', exact: true })).toHaveCount(0);
  await expect(count).toBeDisabled();
  expect(state.writes.map(item => item.body.quantity)).toEqual([10]);
  const line = row.getByTestId('delivery-line').filter({ has: checkbox });
  await line.getByText('Detalle', { exact: true }).click();
  await line.getByRole('button', { name: 'Revisar partida', exact: true }).click();
  const dialog = activeDialog(page);
  const save = dialog.getByRole('button', { name: 'Guardar conteo', exact: true });
  await save.click();
  await expect(dialog.getByRole('alert')).toContainText('Revisa y reconoce los cambios del pedido');
  expect(state.writes).toHaveLength(1);
  await dialog.getByRole('checkbox', { name: 'Revisé los cambios y las cantidades vigentes del pedido.', exact: true }).check();
  await save.click();
  await expect(row).toHaveCount(0);
  expect(state.writes[1].body).toMatchObject({ quantity: 2, expectedOrderVersion: 2, acknowledgeOrderChange: true });
});

test('un conteo incierto detiene el lote y recupera la misma partida antes de continuar', async ({ page }) => {
  const state = deliveryFixture();
  state.loseNextCountResponse();
  await board(page, state);
  const row = await expandCustomer(page, compositeCustomer);
  const count = customerAction(page, compositeCustomer, 'Registrar conteo');
  await count.click();
  const recovery = page.getByRole('region', { name: 'Operación sin confirmación', exact: true });
  await expect(recovery).toBeVisible();
  expect(state.writes).toHaveLength(1);
  const original = state.writes[0];
  await recovery.getByRole('button', { name: 'Reintentar operación', exact: true }).click();
  await expect(recovery).toHaveCount(0);
  await expect(row.getByRole('checkbox', { name: 'Producto A', exact: true })).toHaveCount(0);
  expect(state.writes).toEqual([original, original]);
  expect(state.trip.events.filter((item: any) => item.type === 'Counted')).toHaveLength(1);
  await expect(row.getByRole('checkbox', { name: 'Producto B', exact: true })).toBeChecked();
  await count.click();
  await expect(row).toHaveCount(0);
  expect(state.writes.map(item => item.body.quantity)).toEqual([10, 10, 2]);
});

test('surtir una partida no completa el pedido cuando otra partida sigue sin asignar', async ({ page }) => {
  const state = deliveryFixture();
  state.trip.assignments = state.trip.assignments.filter((item: any) => item.productName !== 'Producto B');
  state.dashboard.operationalDate = true;
  await page.clock.setFixedTime(new Date(deliveryDate + 'T15:00:00Z'));
  await board(page, state);
  const row = customerRow(page, compositeCustomer);
  await expandCustomer(page, compositeCustomer);
  await customerAction(page, compositeCustomer, 'Registrar conteo').click();
  await expect(row).toHaveCount(0);
  await stage(page, 'Carga').click();
  await expandCustomer(page, compositeCustomer);
  await customerAction(page, compositeCustomer, 'Confirmar carga').click();
  await expect(row).toHaveCount(0);
  await depart(page);
  await openDelivery(page, compositeCustomer);
  await confirmDelivery(page).click();
  await expect(activeDialog(page)).toHaveCount(0);
  const assigned = state.trip.assignments.find((item: any) => item.productName === 'Producto A');
  expect(assigned.pendingQuantity).toBe(0); expect(assigned.orderIsComplete).toBe(false);
  expect(state.orders[1].lines[1].deliveredQuantity).toBe(0);
  await expect(page.getByRole('button', { name: `Ver entrega de ${compositeCustomer}`, exact: true })).toHaveCount(0);
  await expect(page.locator('.delivery-trip-summary')).toContainText('parada pendiente');
});

test('intento con entrega de cero conserva mercancía y señala la diferencia', async ({ page }) => {
  const state = deliveryFixture(); state.trip.departedAt = deliveryDate + 'T14:00:00Z'; await board(page, state);
  const dialog = await openDelivery(page);
  await partialQuantity(page).fill('0');
  await dialog.getByLabel('Motivo de la diferencia', { exact: true }).fill('Cliente ausente; se conserva la carga.');
  await confirmDelivery(page).click();
  await expect(dialog).toHaveCount(0);
  expect(state.trip.assignments[0].deliveredQuantity).toBe(0);
  expect(state.trip.assignments[0].custodyQuantity).toBe(25);
  expect(state.trip.assignments[0].pendingQuantity).toBe(50);
  const stop = page.getByTestId('delivery-customer').filter({ hasText: partialCustomer });
  await stop.getByText('Detalle del pedido', { exact: true }).click();
  await expect(stop).toContainText('Diferencia por aclarar');
});

test('permiso de lectura oculta mutaciones y bloquea la gestión de reparto', async ({ page }) => {
  const state = deliveryFixture(); state.setPermissions(['delivery.read.own']); await board(page, state);
  await expect(stage(page, 'Entrega')).toBeDisabled();
  await stage(page, 'Todas las paradas').click();
  const row = customerRow(page, partialCustomer);
  await row.getByRole('button', { name: partialCustomer, exact: true }).click();
  await expect(partialStop(page)).toBeVisible();
  await expect(row.getByRole('button', { name: /Registrar conteo|Confirmar carga|Registrar entrega|Registrar devolución/ })).toHaveCount(0);
  await expect(page.getByTestId('delivery-customer')).toHaveCount(2);
  await page.goto('/admin/reparto');
  await expect(page).toHaveURL(/\/admin\/sin-acceso/);
  expect(state.writes).toHaveLength(0);
});

test('conflicto conserva cantidad y motivo sin reescritura automática', async ({ page }) => {
  const state = deliveryFixture(); state.trip.departedAt = deliveryDate + 'T14:00:00Z'; await board(page, state); state.setConflict(true);
  const dialog = await openDelivery(page);
  await partialQuantity(page).fill('24');
  await dialog.getByLabel('Motivo de la diferencia', { exact: true }).fill('Conservar este motivo al revisar.');
  await confirmDelivery(page).click();
  await expect(dialog.getByRole('alert')).toContainText('El pedido cambió');
  await expect(partialQuantity(page)).toHaveValue('24');
  await expect(dialog.getByLabel('Motivo de la diferencia', { exact: true })).toHaveValue('Conservar este motivo al revisar.');
  expect(state.writes).toHaveLength(1);
  await expect(confirmDelivery(page)).toBeDisabled();
});

test('respuesta incierta reintenta la misma operación sin duplicar entrega', async ({ page }) => {
  const state = deliveryFixture(); state.trip.departedAt = deliveryDate + 'T14:00:00Z'; await board(page, state); state.loseNextDeliveryResponse();
  const dialog = await openDelivery(page);
  await confirmDelivery(page).click();
  await expect(dialog.getByRole('alert')).toContainText(/confirmación|respuesta/i);
  await expect(partialQuantity(page)).toBeDisabled();
  await dialog.getByRole('button', { name: 'Reintentar operación', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  expect(state.writes).toHaveLength(2); expect(state.writes[1].body).toEqual(state.writes[0].body);
  expect(state.trip.assignments[0].deliveredQuantity).toBe(25);
  expect(state.trip.events.filter((item: any) => item.type === 'Delivered')).toHaveLength(1);
});

test('recargar conserva la referencia pendiente y recupera la entrega sin duplicarla', async ({ page }) => {
  const state = deliveryFixture(); state.trip.departedAt = deliveryDate + 'T14:00:00Z'; await board(page, state); state.loseNextDeliveryResponse();
  const dialog = await openDelivery(page);
  await confirmDelivery(page).click();
  await expect(dialog.getByRole('alert')).toContainText(/confirmación|respuesta/i);
  const original = state.writes[0].body;
  const pending = await page.evaluate(() => Object.entries(sessionStorage)
    .filter(([key]) => key.startsWith('prodimt.delivery.pending.'))
    .map(([, value]) => JSON.parse(value)));
  expect(pending).toHaveLength(1); expect(pending[0].body).toEqual(original);
  expect(JSON.stringify(pending)).not.toContain('mock-admin-jwt');
  page.once('dialog', prompt => prompt.accept());
  await page.reload();
  const recovery = page.getByRole('region', { name: 'Operación sin confirmación', exact: true });
  await expect(recovery).toBeVisible();
  await recovery.getByRole('button', { name: 'Reintentar operación', exact: true }).click();
  await expect(recovery).toHaveCount(0);
  expect(state.writes).toHaveLength(2); expect(state.writes[1].body).toEqual(original);
  expect(state.trip.assignments[0].deliveredQuantity).toBe(25);
  expect(state.trip.events.filter((item: any) => item.type === 'Delivered')).toHaveLength(1);
  expect(await page.evaluate(() => Object.keys(sessionStorage).filter(key => key.startsWith('prodimt.delivery.pending.')))).toEqual([]);
});

test('gestión reserva sólo la cantidad indicada para una vuelta', async ({ page }) => {
  const state = deliveryFixture(); state.setPermissions(['delivery.manage']); await board(page, state, true);
  await page.getByRole('button', { name: /Asignar a vuelta.*Cliente Reparto Uno.*Tortilla demo/ }).click();
  const dialog = activeDialog(page);
  await dialog.getByRole('combobox', { name: 'Vuelta de destino', exact: true }).selectOption(secondDeliveryTripId);
  await dialog.getByLabel('Cantidad a asignar (kg)', { exact: true }).fill('15');
  await dialog.getByRole('button', { name: 'Confirmar asignación', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  expect(state.writes).toHaveLength(1); expect(state.writes[0].path).toMatch(/\/api\/admin\/delivery\/trips\/.*\/assignments$/);
  expect(state.writes[0].body.quantity).toBe(15);
  expect(state.orders[0].lines[0].requestedQuantity).toBe(50);
  expect(state.orders[0].lines[0].availableQuantity).toBe(10);
});

for (const width of [320, 1440]) {
  test(`reparto conserva controles y borrador sin desbordamiento a ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 950 }); const state = deliveryFixture(); state.trip.departedAt = deliveryDate + 'T14:00:00Z'; await board(page, state);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const dialog = await openDelivery(page);
    await partialQuantity(page).fill('24');
    await dialog.getByLabel('Motivo de la diferencia', { exact: true }).fill('Borrador de entrega responsivo.');
    await page.setViewportSize({ width: width === 320 ? 1440 : 320, height: 950 });
    await expect(dialog.getByLabel('Motivo de la diferencia', { exact: true })).toHaveValue('Borrador de entrega responsivo.');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath(`delivery-${width}.png`), fullPage: false });
    expect(state.writes).toHaveLength(0);
  });
}
