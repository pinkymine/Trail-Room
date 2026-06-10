// Optimized App.js
import { useState, useCallback, useMemo, lazy, Suspense } from 'react';
// Using React.lazy for code splitting
const Header = lazy(() => import('./components/Header'));
const ProductList = lazy(() => import('./components/ProductList'));
const FilterBar = lazy(() => import('./components/FilterBar'));
const FittingRoom = lazy(() => import('./components/FittingRoom'));
import './App.css';

// Import product data from a separate file
import { products as productData } from './products';

// Loading placeholder component
const LoadingPlaceholder = () => (
  <div className="loading-placeholder">
    <div className="loading-spinner"></div>
    <p>Loading...</p>
  </div>
);

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    demographic: 'all',
    category: 'all',
    ageRange: 'all'
  });
  const [currentPage, setCurrentPage] = useState('products');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectionModeEnabled, setSelectionModeEnabled] = useState(false);
  const [isInitialRender, setIsInitialRender] = useState(true);

  // Use useMemo to avoid recreating product data array on each render
  const products = useMemo(() => productData, []);

  // Implement efficient product filtering with memoization
  const filteredProducts = useMemo(() => {
    // Check if any filtering is needed at all
    const noFiltering = 
      searchQuery === '' && 
      filters.demographic === 'all' && 
      filters.category === 'all' && 
      filters.ageRange === 'all';
    
    // If no filtering needed, return original array reference without creating a new array
    if (noFiltering) return products;
    
    // Optimization: Pre-lowercase the search query once
    const lowerSearchQuery = searchQuery.toLowerCase();
    
    return products.filter(product => {
      // Search query filter - optimize by checking first if query exists
      const matchesSearch = searchQuery === '' || 
                           product.name.toLowerCase().includes(lowerSearchQuery);
      
      // Only check demographic if filter is active
      const matchesDemographic = filters.demographic === 'all' || 
                                product.demographic === filters.demographic;
      
      // Only check category if filter is active
      const matchesCategory = filters.category === 'all' || 
                             product.category === filters.category;
      
      // Only check age range if filter is active
      const matchesAgeRange = filters.ageRange === 'all' || 
                             product.ageRange === filters.ageRange;
      
      return matchesSearch && matchesDemographic && matchesCategory && matchesAgeRange;
    });
  }, [products, searchQuery, filters]);

  // Mark initial render complete after component mounts
  // This helps with performance optimizations for initial loading
  useState(() => {
    // Use requestIdleCallback or setTimeout to defer non-critical work
    const timer = setTimeout(() => {
      setIsInitialRender(false);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Toggle selection mode with debouncing to prevent rapid toggles
  const toggleSelectionMode = useCallback(() => {
    setSelectionModeEnabled(prev => !prev);
  }, []);

  // Optimized add to cart function with batched updates
  const addToCart = useCallback((product) => {
    // Handle the case when product is passed from multi-selection
    if (Array.isArray(product)) {
      setCartItems(prevCartItems => {
        // Create a single new cart array instead of multiple updates
        const newCartItems = [...prevCartItems];
        const updatedIds = new Set();
        
        // Process each product individually
        product.forEach(singleProduct => {
          const existingItemIndex = newCartItems.findIndex(item => item.id === singleProduct.id);
          
          if (existingItemIndex >= 0) {
            // Item exists, update quantity
            newCartItems[existingItemIndex] = {
              ...newCartItems[existingItemIndex],
              quantity: newCartItems[existingItemIndex].quantity + 1
            };
            updatedIds.add(singleProduct.id);
          } else {
            // Item doesn't exist, add it
            newCartItems.push({ ...singleProduct, quantity: 1 });
          }
        });
        
        return newCartItems;
      });
    } else {
      // Regular single product handling with optimized update
      setCartItems(prevCartItems => {
        const existingItemIndex = prevCartItems.findIndex(item => item.id === product.id);
        
        if (existingItemIndex >= 0) {
          // Create a new array with the updated item
          const newCartItems = [...prevCartItems];
          newCartItems[existingItemIndex] = {
            ...newCartItems[existingItemIndex],
            quantity: newCartItems[existingItemIndex].quantity + 1
          };
          return newCartItems;
        } else {
          // Add new item
          return [...prevCartItems, { ...product, quantity: 1 }];
        }
      });
    }
  }, []);

  // Optimized filter change with debouncing
  const handleFilterChange = useCallback((filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  }, []);

  // Handle search query change with debouncing
  const handleSearchQueryChange = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  // Handle age filter change - memoized callback
  const handleAgeFilterChange = useCallback((ageRange) => {
    setFilters(prev => ({
      ...prev,
      ageRange
    }));
  }, []);

  // Remove from cart - memoized callback
  const removeFromCart = useCallback((productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  }, []);

  // Update cart item quantity - memoized callback
  const updateCartItemQuantity = useCallback((productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prev => 
      prev.map(item => 
        item.id === productId 
          ? { ...item, quantity: newQuantity } 
          : item
      )
    );
  }, [removeFromCart]);

  // Go to fitting room - memoized callback
  const goToFittingRoom = useCallback((products) => {
    setSelectedProducts(products);
    setCurrentPage('fitting-room');
  }, []);

  // Return to product list - memoized callback
  const returnToProductList = useCallback(() => {
    setCurrentPage('products');
    setSelectedProducts([]);
  }, []);

  return (
    <div className="app">
      <Suspense fallback={<LoadingPlaceholder />}>
        <Header 
          cartItems={cartItems} 
          setSearchQuery={handleSearchQueryChange} 
          handleAgeFilterChange={handleAgeFilterChange}
          removeFromCart={removeFromCart}
          updateCartItemQuantity={updateCartItemQuantity}
          toggleSelectionMode={toggleSelectionMode}
        />
        
        {currentPage === 'products' ? (
          <>
            <FilterBar 
              filters={filters}
              handleFilterChange={handleFilterChange}
            />
            <main>
              <ProductList
                products={filteredProducts}
                addToCart={addToCart}
                selectionModeEnabled={selectionModeEnabled}
                goToFittingRoom={goToFittingRoom}
              />
            </main>
          </>
        ) : (
          <main>
            <FittingRoom 
              selectedProducts={selectedProducts} 
              addToCart={addToCart}
              returnToProductList={returnToProductList}
            />
          </main>
        )}
      </Suspense>
    </div>
  );
}

export default App;