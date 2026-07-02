declare module '*.css';
declare module 'react-dom/client' {
  import type { ReactElement } from 'react';
  export function createRoot(container: Element | DocumentFragment): {
    render(element: ReactElement): void;
  };
}
declare module 'react/jsx-runtime' {
  export function jsx(type: any, props: any, key?: any): any;
  export function jsxs(type: any, props: any, key?: any): any;
  export function jsxDEV(type: any, props: any, key?: any): any;
}
