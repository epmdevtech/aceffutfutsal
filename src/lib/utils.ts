export function formatDate(dateString: string): string {
  const [year, month, day] = dateString.split('-');
  return year && month && day ? `${day}/${month}/${year}` : dateString;
}
