type EntityId = number | string
type Entity<T> = T | EntityId | null | undefined

/**
 * Extracts the ID from a Payload entity.
 * Handles cases where Payload returns either a full object or just an ID.
 * @param entity The entity to extract the ID from.
 * @returns The ID of the entity, or null if not found.
 */
const getEntityId = <T extends { id: EntityId }>(entity: Entity<T>): EntityId | null => {
  if (entity === null || typeof entity === 'undefined') {
    return null
  }
  if (typeof entity === 'object' && entity !== null) {
    return entity.id
  }
  return entity
}

export const entityUtils = {
  getEntityId,
}
