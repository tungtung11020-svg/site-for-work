declare module '*.scss' {
  const content: { readonly [className: string]: string } & string;
  export default content;
}
