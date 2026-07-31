export const formatSize = (bytes: number): string => {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return '0 KB'
  }

  const KB = 1024
  const MB = KB * 1024
  const GB = MB * 1024

  const format = (value: number) => {
    const formatted = Number.isInteger(value) ? value.toString() : value.toFixed(2).replace(/\.0+$|(?<=\.[0-9]*[1-9])0+$/, '')
    return formatted
  }

  if (bytes >= GB) {
    return `${format(bytes / GB)} GB`
  }

  if (bytes >= MB) {
    return `${format(bytes / MB)} MB`
  }

  return `${format(bytes / KB)} KB`
}
