import React from 'react'

// Simulate slow loading
const Product: React.FC = async () => {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  return (
    <div>
      <h1>This is Complete  product</h1>
    </div>
  );
};

/**
 * React.FC is a type annotation for function components in React.
 * It provides type checking for props and ensures the function returns valid JSX.
 * However, React.FC does not support async components directly.
 * For async server components (like in Next.js), you should use:
 * 
 * const Product = async (): Promise<JSX.Element> => { ... }
 * 
 * instead of React.FC.
 */

// Export the component as default
export default Product;
