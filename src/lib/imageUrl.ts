export function imageUrl(fileName: string): string {
  return `${import.meta.env.BASE_URL}images/${fileName}`;
}
