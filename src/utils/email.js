// Anti-spam: la direccion se guarda en partes para que nunca aparezca completa
// en el HTML ni en el JS publicado (los bots buscan el patron usuario@dominio).
// Se arma recien en el navegador, despues de que la pagina carga.
const USER = ['ad', 'ara', 'den', 'is']
const DOMAIN = ['gm', 'ail', '.', 'co', 'm']

export function getEmail() {
  return `${USER.join('')}${String.fromCharCode(64)}${DOMAIN.join('')}`
}
