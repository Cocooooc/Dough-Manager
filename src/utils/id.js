// Tiny id generator. Good enough for local/mock state; swap for a real
// scheme (server-assigned ids, uuid, etc.) once there's a backend.
let counter = 0;

export function uid(prefix = 'id') {
  counter += 1;
  return `${prefix}_${Date.now().toString(36)}_${counter}`;
}
