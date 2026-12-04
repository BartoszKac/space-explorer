import { computed, Resource, Signal } from '@angular/core';

import { errorMessage } from './error-message';

export interface ResourceView<T> {
  readonly data: Signal<T | undefined>;
  readonly error: Signal<string | null>;
  readonly loading: Signal<boolean>;
}

export function viewOf<T>(resource: Resource<T | undefined>): ResourceView<T> {
  return {
    data: computed(() => (resource.hasValue() ? resource.value() : undefined)),
    error: computed(() => (resource.status() === 'error' ? errorMessage(resource.error()) : null)),
    loading: computed(() => resource.isLoading() && !resource.hasValue()),
  };
}
