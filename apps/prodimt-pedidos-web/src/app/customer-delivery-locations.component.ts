import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, DestroyRef, Input, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { timeout } from 'rxjs';
import { DeliveryApiService, DeliveryLocationPoint, safeDeliveryMapsUrl } from './delivery-api.service';

@Component({
  selector: 'app-customer-delivery-locations',
  imports: [FormsModule],
  templateUrl: './customer-delivery-locations.component.html',
  styles: [`
    :host { display: block; min-width: 0; }
    summary { cursor: pointer; font-weight: 700; }
    .location-list, .location-item { display: grid; gap: 8px; }
    .location-list { margin-top: 10px; }
    .location-item { border: 1px solid #d8e1e3; padding: 10px; border-radius: 8px; }
    label { display: grid; gap: 3px; font-size: .9rem; }
    input { min-width: 0; width: 100%; }
    .location-actions { display: flex; flex-wrap: wrap; gap: 8px; }
    p { margin: 0; }
  `]
})
export class CustomerDeliveryLocationsComponent {
  @Input({ required: true }) customerId!: string;
  readonly isSaving = signal(false);
  protected readonly standalone = { standalone: true };
  protected locations: DeliveryLocationPoint[] = [];
  protected loading = false;
  protected loaded = false;
  protected error: string | null = null;
  protected notice: string | null = null;
  protected conflict = false;
  private version = 0;
  private snapshot = '[]';
  private pending: { body: string; operationId: string } | null = null;
  private readonly api = inject(DeliveryApiService);
  private readonly detector = inject(ChangeDetectorRef);
  private readonly destroy = inject(DestroyRef);

  get dirty(): boolean { return this.loaded && this.snapshot !== JSON.stringify(this.locations); }

  protected load(): void {
    if (this.loading || this.isSaving()) return;
    this.loading = true;
    this.error = this.notice = null;
    this.api.getCustomerLocations(this.customerId).pipe(timeout(15_000), takeUntilDestroyed(this.destroy)).subscribe({
      next: value => {
        this.version = value.version;
        this.locations = value.locations;
        this.snapshot = JSON.stringify(value.locations);
        this.loaded = true;
        this.loading = this.conflict = false;
        this.pending = null;
        this.detector.markForCheck();
      },
      error: error => {
        this.loading = false;
        this.error = this.message(error, 'No se pudieron consultar las ubicaciones.');
        this.detector.markForCheck();
      }
    });
  }

  protected add(): void {
    this.locations.push({ name: this.locations.length ? '' : 'Principal', mapsUrl: '', address: '' });
  }

  protected save(): void {
    if (!this.dirty || this.isSaving() || this.conflict) return;
    const locations = this.locations.map((point, index) => ({
      name: index === 0 ? 'Principal' : point.name.trim(),
      mapsUrl: point.mapsUrl?.trim() || null,
      address: point.address?.trim() || null
    }));
    this.notice = null;
    if (locations.some((point, index) => point.mapsUrl ? !safeDeliveryMapsUrl(point.mapsUrl) :
      index > 0 || !point.address) || locations.some(point => !point.name)) {
      this.error = 'Captura un enlace válido de Google Maps y un nombre para cada ubicación adicional.';
      return;
    }

    const body = JSON.stringify(locations);
    if (this.pending?.body !== body) this.pending = { body, operationId: crypto.randomUUID() };
    this.isSaving.set(true);
    this.error = null;
    this.api.saveCustomerLocations(this.customerId, { locations, operationId: this.pending.operationId, expectedVersion: this.version })
      .pipe(timeout(15_000), takeUntilDestroyed(this.destroy)).subscribe({
        next: result => {
          this.isSaving.set(false);
          this.pending = null;
          this.version = result.version ?? this.version;
          this.locations = locations;
          this.snapshot = body;
          this.notice = 'Ubicaciones guardadas.';
          this.detector.markForCheck();
        },
        error: error => {
          this.isSaving.set(false);
          this.conflict = error instanceof HttpErrorResponse && error.status === 409 && error.error?.retrySameOperation !== true;
          this.error = this.message(error, 'No se pudo comprobar el guardado. Reintenta para verificarlo.');
          this.detector.markForCheck();
        }
      });
  }

  private message(error: unknown, fallback: string): string {
    return error instanceof HttpErrorResponse && typeof error.error?.error === 'string' ? error.error.error : fallback;
  }
}
