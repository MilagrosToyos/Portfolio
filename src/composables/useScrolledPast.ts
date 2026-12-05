import { onScopeDispose, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'

/**
 * `true` cuando el elemento ya quedó por encima de la pantalla (se scrolleó más allá).
 * Usa IntersectionObserver: no escucha cada evento de scroll.
 */
export function useScrolledPast(target: MaybeRefOrGetter<Element | null | undefined>) {
  const past = ref(false)
  let observer: IntersectionObserver | undefined

  const stop = watch(
    () => toValue(target),
    (element) => {
      observer?.disconnect()
      observer = undefined
      if (!element || typeof IntersectionObserver === 'undefined') return

      observer = new IntersectionObserver((entries) => {
        const entry = entries[entries.length - 1]
        if (!entry) return
        past.value = !entry.isIntersecting && entry.boundingClientRect.top < 0
      })
      observer.observe(element)
    },
    { immediate: true, flush: 'post' },
  )

  onScopeDispose(() => {
    stop()
    observer?.disconnect()
  })

  return past
}
