// Host half of dsh-model-row-fix.
//
// The fix is entirely a renderer-side stylesheet shipped through the package's
// "./client" export. This host entry exists so the package can be listed as a
// normal DSH bundle: it deliberately registers no services, routes or config.

export const name = 'dsh-model-row-fix'

export function apply() {
  // Intentionally empty. Unloading the bundle removes the inserted row and
  // the web client's effect removes its <style> element.
}
