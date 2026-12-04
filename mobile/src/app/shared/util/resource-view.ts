import { computed, Resource, Signal } from '@angular/core';

export interface ResourceView<T> {
  readonly data: Signal<T | undefined>;
  readonly error: Signal<string | null>;
  readonly loading: Signal<boolean>;
}

export function viewOf<T>(resource: Resource<T | undefined>, errorText = 'Nie udało się pobrać danych. Sprawdź internet.'): ResourceView<T> {
  return {
    data: computed(() => (resource.hasValue() ? resource.value() : undefined)),
    error: computed(() => (resource.status() === 'error' ? errorText : null)),
    loading: computed(() => resource.isLoading() && !resource.hasValue()),
  };
}
