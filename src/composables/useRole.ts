import { computed, ref } from 'vue'
import type { Role } from '@/types/content'

/** Parámetro de URL para compartir un perfil: `?perfil=data`. */
export const ROLE_PARAM = 'perfil'
export const ROLES: readonly Role[] = ['fullstack', 'data']
const DEFAULT_ROLE: Role = 'fullstack'

function isRole(value: unknown): value is Role {
  return value === 'fullstack' || value === 'data'
}

function readFromUrl(): Role | null {
  const value = new URLSearchParams(window.location.search).get(ROLE_PARAM)
  return isRole(value) ? value : null
}

function writeToUrl(role: Role) {
  const url = new URL(window.location.href)
  if (role === DEFAULT_ROLE) url.searchParams.delete(ROLE_PARAM)
  else url.searchParams.set(ROLE_PARAM, role)
  window.history.replaceState(window.history.state, '', url)
}

const role = ref<Role>(readFromUrl() ?? DEFAULT_ROLE)

/**
 * Perfil activo, compartido por el toggle del hero y el de Skills.
 * Se refleja en la URL para poder mandar el link directo a un perfil.
 */
export function useRole() {
  function setRole(next: Role) {
    role.value = next
    writeToUrl(next)
  }

  return {
    role: computed(() => role.value),
    roles: ROLES,
    setRole,
  }
}

/** Solo para tests: vuelve a leer el perfil desde la URL actual. */
export function resetRoleState() {
  role.value = readFromUrl() ?? DEFAULT_ROLE
}
