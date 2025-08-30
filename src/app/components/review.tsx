import React from 'react'

const ProductReview: React.FC = async () => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    return <div> <h1>THis is Complete  product Review </h1> </div>;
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
export default ProductReview;