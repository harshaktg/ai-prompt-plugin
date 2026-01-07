/// <reference types="react" />

// Declare React as coming from global scope but with proper types
declare const React: typeof import('react');

// Ensure JSX types are available
declare namespace JSX {
  interface IntrinsicElements extends React.JSX.IntrinsicElements {}
}

