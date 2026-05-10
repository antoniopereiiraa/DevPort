/**
 * Utilitário para otimização de imagens do Supabase
 * Permite redimensionamento, ajuste de qualidade e conversão de formato on-the-fly
 */

interface OptimizeOptions {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'webp' | 'avif' | 'origin';
  resize?: 'cover' | 'contain' | 'fill';
}

export const getOptimizedUrl = (url: string | null | undefined, options: OptimizeOptions = {}) => {
  if (!url) return '';
  
  // Verifica se é uma URL do Supabase Storage
  if (!url.includes('supabase.co/storage/v1/object/public/')) {
    return url;
  }

  const {
    width,
    height,
    quality = 80,
    format = 'webp',
    resize = 'cover'
  } = options;

  const params = new URLSearchParams();
  
  if (width) params.append('width', width.toString());
  if (height) params.append('height', height.toString());
  if (quality) params.append('quality', quality.toString());
  if (format && format !== 'origin') params.append('format', format);
  if (resize) params.append('resize', resize);

  // Se não houver parâmetros relevantes, retorna a URL original
  const queryString = params.toString();
  if (!queryString) return url;

  // Adiciona os parâmetros à URL
  // O Supabase Image Transformation usa query parameters ou uma estrutura de URL específica
  // Para a maioria das configurações padrão, anexar como query params funciona
  return `${url}?${queryString}`;
};
