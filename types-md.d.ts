// Permite importar los artículos del blog como texto (ver next.config.mjs).
declare module '*.md' {
  const content: string;
  export default content;
}
