

import {Suspense} from 'react'
import Product from '../components/product'
import ProductReview from '../components/review'
import CountdownFallback from '../components/CountdownFallback'
import CountdownFallback2 from '../components/CountdownFallback2'

const ProductPage: React.FC = () => {

  // const [count, setCount] = useState(5); // start from 5

  // useEffect(() => {
  //   if (count <= 1) return; // stop at 1

  //   const timer = setTimeout(() => {
  //     setCount((prev) => prev - 1);
  //   }, 1000);

  //   return () => clearTimeout(timer);
  // }, [count]);

  return (

  <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen p-4 md:p-8 mt-12">
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
      
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
          <h1 className="text-3xl md:text-4xl font-bold">Benefits of React Suspense</h1>
          <p className="mt-2 text-blue-100">Improving user experience with declarative loading states</p>
      </div>
        
     
      <div className="p-6 md:p-8">
          <p className="text-lg text-gray-700 mb-6">
              React Suspense provides two main benefits for your application:
          </p>

          <div className="mt-8 bg-gray-800 rounded-lg p-4 text-sm">
              <pre className="text-green-400 overflow-x-auto">
                <code>
                <Suspense fallback={<CountdownFallback/>}>
                  <Product />
                </Suspense>

                <Suspense fallback={<CountdownFallback2/>}>
                  <ProductReview />
                </Suspense>
                </code>
              </pre>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            
              <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                  <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                          <span className="text-blue-600 font-bold">1</span>
                      </div>
                      <h2 className="text-xl font-semibold text-gray-800">Better Loading States</h2>
                  </div>
                  <p className="text-gray-700">
                      Suspense lets you declaratively specify loading states while components are fetching data. 
                      Instead of seeing a blank screen, users see meaningful fallback content.
                  </p>
              </div>
              
          
              <div className="bg-indigo-50 rounded-lg p-6 border border-indigo-200">
                  <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                          <span className="text-indigo-600 font-bold">2</span>
                      </div>
                      <h2 className="text-xl font-semibold text-gray-800">Coordinated Loading</h2>
                  </div>
                  <p className="text-gray-700">
                      You can wrap multiple components in Suspense boundaries to coordinate their loading behavior, 
                      preventing a jumpy UI as different parts load at different times.
                  </p>
              </div>
          </div>
          
          
          <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">Implementation Benefits</h3>
          <ul className="space-y-4">
              <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1 mr-3 flex-shrink-0">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                  </div>
                  <p className="text-gray-700">Users immediately see Loading Product and Reviews... while the Product component waits 3 seconds</p>
              </li>
              
              <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1 mr-3 flex-shrink-0">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                  </div>
                  <p className="text-gray-700">The ProductReview component can load independently with its own loading state</p>
              </li>
              
              <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1 mr-3 flex-shrink-0">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                  </div>
                  <p className="text-gray-700">If ProductReview loads faster than Product, it wont be blocked by the slower component</p>
              </li>
              
              <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1 mr-3 flex-shrink-0">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                  </div>
                  <p className="text-gray-700">You avoid having to manage loading states within each component</p>
              </li>
          </ul>
          
          
          
      </div>
        
       
      <div className="bg-gray-100 p-4 text-center text-gray-600 text-sm">
          <p>React Suspense simplifies async UI development and improves user experience</p>
      </div>
    </div>
  </div>
  )
}
export default ProductPage;
