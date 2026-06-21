/**
 * Resolve URL de imagem do produto.
 * Caminhos locais (/catalog/...) são servidos pelo frontend (Nginx).
 */
export function resolveImageUrl(imageUrl) {
  if (!imageUrl) return null;
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
    return imageUrl;
  }
  if (imageUrl.startsWith('/')) {
    return imageUrl;
  }
  return `/${imageUrl}`;
}
