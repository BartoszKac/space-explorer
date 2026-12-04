import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';

const FALLBACK_MESSAGE = 'Nie udało się pobrać danych.';

const STATUS_MESSAGES: Partial<Record<number, string>> = {
  [HttpStatusCode.NotFound]: 'Nie znaleziono takiego obiektu w źródle danych.',
  [HttpStatusCode.TooManyRequests]: 'Przekroczono limit zapytań do zewnętrznego serwisu. Spróbuj później.',
  [HttpStatusCode.BadGateway]: 'Zewnętrzny serwis chwilowo nie działa. Spróbuj za chwilę lub wybierz inną zakładkę.',
  [HttpStatusCode.ServiceUnavailable]: 'Brak połączenia z zewnętrznym serwisem. Spróbuj za chwilę.',
};

export function errorMessage(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) {
    return FALLBACK_MESSAGE;
  }
  return STATUS_MESSAGES[error.status] ?? error.error?.detail ?? FALLBACK_MESSAGE;
}
