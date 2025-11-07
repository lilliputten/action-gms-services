declare module '*.json' {
  const data: any; // Or a more specific interface if you know the structure
  export default value;
}

declare module '*.yaml' {
  const data: any;
  export default data;
}

declare module '*.svg' {
  const src: string;
  export default src;
}

declare module '*.scss';
