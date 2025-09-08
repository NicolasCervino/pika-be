const convertToNumber = (id: string | number | undefined): number | undefined => {
  if (id === undefined || id === null) return undefined
  const num = Number(id)
  return isNaN(num) ? undefined : num
}

const convertArrayToNumbers = (
  ids: (string | number)[] | string | number | undefined,
): number[] => {
  if (!ids) return []
  if (Array.isArray(ids)) {
    return ids.map(convertToNumber).filter((id): id is number => id !== undefined)
  }
  const num = convertToNumber(ids)
  return num !== undefined ? [num] : []
}
export const numberUtils = {
  convertToNumber,
  convertArrayToNumbers,
}
