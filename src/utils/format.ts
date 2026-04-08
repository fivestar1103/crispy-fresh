export function formatPrice(won: number): string {
  return Math.round(won).toLocaleString('ko-KR') + '원'
}
