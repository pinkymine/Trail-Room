// Optimized ProductList.js
import { useState, useEffect, useCallback, memo, useMemo } from 'react';
import '../styles/ProductList.css';
import { ShoppingCart, Shirt, Check, Star, Search, CheckSquare } from 'lucide-react';

// Optimized image component with proper loading strategy
const ProductImage = memo(({ product, onLoad, onError, isLoaded }) => {
  // Use state to track image loading status
  const [imageFailed, setImageFailed] = useState(false);

  // Get the appropriate image source with fallback
  const imageSource = useMemo(() => {
    if (imageFailed) {
      return '/assets/img/product-placeholder.jpg';
    }
    return product.images ? product.images[0] : product.image;
  }, [product.images, product.image, imageFailed]);

  const handleImageError = useCallback(() => {
    setImageFailed(true);
    onError();
  }, [onError]);

  const handleImageLoad = useCallback(() => {
    onLoad();
  }, [onLoad]);

  return (
    <>
      {/* Show placeholder while image is loading */}
      {!isLoaded && !imageFailed && (
        <div className="image-placeholder"></div>
      )}
      
      {/* Lazy load images with loading="lazy" and width/height to prevent layout shifts */}
      <img 
        src={imageSource}
        alt={product.name} 
        className={`product-image ${imageFailed ? 'image-error' : ''} ${isLoaded ? 'loaded' : 'loading'}`}
        loading="lazy"
        width="200"
        height="200"
        onLoad={handleImageLoad}
        onError={handleImageError}
      />
    </>
  );
});

// Optimized rating component
const StarRating = memo(({ rating }) => {
  return (
    <div className="star-rating">
      {[...Array(5)].map((_, index) => (
        <Star 
          key={index}
          size={16}
          fill={index < Math.floor(rating) ? "currentColor" : "none"}
          color="currentColor"
        />
      ))}
    </div>
  );
});

// Create memoized product card component with image optimization
const ProductCard = memo(({ 
  product, 
  isSelected, 
  selectionModeEnabled, 
  onSelect, 
  onAddToCart
}) => {
  // Use state to track image loading status
  const [imageLoaded, setImageLoaded] = useState(false);

  // Prevent unnecessary re-renders by memoizing handlers
  const handleCardClick = useCallback(() => {
    onSelect();
  }, [onSelect]);

  const handleAddToCartClick = useCallback((e) => {
    e.stopPropagation();
    onAddToCart(product);
  }, [onAddToCart, product]);

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
  }, []);

  const handleImageError = useCallback(() => {
    // Image error handling now delegated to ImageComponent
  }, []);

  // Optimized product card render
  return (
    <div
      className={`product-card ${isSelected ? 'selected' : ''} ${!selectionModeEnabled ? 'selection-disabled' : ''}`}
      onClick={handleCardClick}
      data-product-id={product.id}
    >
      {/* Multi-selection indicator for each product */}
      {selectionModeEnabled && (
        <div className="multi-select-indicator">
          <CheckSquare size={16} />
        </div>
      )}
      
      {product.isNew && <div className="product-tag new-tag">NEW</div>}
      {product.discount > 0 && <div className="product-tag discount-tag">{product.discount}% OFF</div>}
      
      <div className="product-image-container">
        <ProductImage 
          product={product}
          onLoad={handleImageLoad}
          onError={handleImageError}
          isLoaded={imageLoaded}
        />
        
        {isSelected && (
          <div className="selection-indicator">
            <Check size={24} />
          </div>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price-container">
          <p className="product-price">${product.price.toFixed(2)}</p>
          {product.originalPrice && (
            <p className="product-original-price">${product.originalPrice.toFixed(2)}</p>
          )}
        </div>
        
        <div className="product-metadata">
          {product.rating && (
            <div className="product-rating">
              <StarRating rating={product.rating} />
              <span className="rating-count">({product.ratingCount || 0})</span>
            </div>
          )}
        </div>
        
        <button
          className="add-to-cart-btn"
          onClick={handleAddToCartClick}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
});

// Memoized notification component with optimized rendering
const Notification = memo(({ notification }) => {
  if (!notification.show) return null;
  
  // Use memo for image source with fallback handling
  const productImageSrc = useMemo(() => {
    if (!notification.product) return null;
    return notification.product.images ? 
      notification.product.images[0] : 
      notification.product.image;
  }, [notification.product]);
  
  return (
    <div className="notification-toast">
      <div className="notification-content">
        <div className="notification-icon">
          <ShoppingCart size={20} />
        </div>
        <div className="notification-message">
          {notification.message}
        </div>
      </div>
      {notification.product && productImageSrc && (
        <div className="notification-product">
          <img 
            src={productImageSrc}
            alt={notification.product?.name || "Product"} 
            className="notification-product-image"
            width="50"
            height="50"
          />
        </div>
      )}
    </div>
  );
});

// Selection bar component extracted and memoized
const SelectionBar = memo(({ selectedCount, onAddSelectedToCart, onGoToFittingRoom }) => {
  if (selectedCount === 0) return null;
  
  return (
    <div className="selection-bar">
      <div className="selection-info">
        <span className="selection-count">{selectedCount}</span>
        <span className="selection-text">Products Selected</span>
      </div>
      <div className="selection-actions">
        <button
          className="action-button add-selected-btn"
          onClick={onAddSelectedToCart}
        >
          <ShoppingCart className="icon" size={18} />
          Add to Cart
        </button>
        <button
          className="action-button fitting-room-btn"
          onClick={onGoToFittingRoom}
        >
          <Shirt className="icon" size={18} />
          Try On
        </button>
      </div>
    </div>
  );
});

// Empty state component extracted and memoized
const EmptyState = memo(() => (
  <div className="no-products">
    <div className="empty-state-icon">
      <Search size={48} className="search-icon" />
    </div>
    <p>No products found</p>
    <p className="empty-state-subtitle">Try adjusting your filters or search criteria</p>
  </div>
));

// Main component with performance optimizations
function ProductList({ products, addToCart, selectionModeEnabled, goToFittingRoom }) {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [notification, setNotification] = useState({ show: false, message: '', product: null });
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [isIntersectionObserverSupported] = useState(() => typeof IntersectionObserver !== 'undefined');
  
  // Virtual scrolling optimization - only render visible products
  useEffect(() => {
    // If Intersection Observer is not supported, show all products
    if (!isIntersectionObserverSupported) {
      setVisibleProducts(products);
      return;
    }

    // Initial set - show first batch of products
    setVisibleProducts(products.slice(0, 8));
    
    // Set up intersection observer for virtual scrolling
    const options = {
      root: null,
      rootMargin: '200px', // Load products before they come into view
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // When the sentinel element is visible, load more products
          setVisibleProducts(prev => {
            if (prev.length >= products.length) return prev;
            return [...products.slice(0, Math.min(prev.length + 4, products.length))];
          });
        }
      });
    }, options);

    // Add sentinel element to observe
    const sentinel = document.getElementById('product-list-sentinel');
    if (sentinel) {
      observer.observe(sentinel);
    }

    return () => {
      if (sentinel) {
        observer.unobserve(sentinel);
      }
    };
  }, [products, isIntersectionObserverSupported]);
  
  // Clear selected products when selection mode is disabled
  useEffect(() => {
    if (!selectionModeEnabled) {
      setSelectedProducts([]);
    }
  }, [selectionModeEnabled]);
  
  // Effect to automatically hide notification after 3 seconds
  useEffect(() => {
    let timer;
    if (notification.show) {
      timer = setTimeout(() => {
        setNotification({ show: false, message: '', product: null });
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [notification.show]);
  
  // Toggle product selection - memoized callback
  const toggleProductSelection = useCallback((product) => {
    // Only allow selection if selection mode is enabled
    if (!selectionModeEnabled) return;
    
    setSelectedProducts(prevSelected => {
      const isAlreadySelected = prevSelected.some(item => item.id === product.id);
      
      if (isAlreadySelected) {
        // If already selected, remove it
        return prevSelected.filter(item => item.id !== product.id);
      } else {
        // If not selected, add it
        return [...prevSelected, product];
      }
    });
  }, [selectionModeEnabled]);
  
  // Handle adding to cart - memoized callback
  const handleAddToCart = useCallback((product) => {
    // Add the product to cart
    addToCart(product);
    
    // Show notification
    setNotification({
      show: true,
      message: `${product.name} successfully added to cart!`,
      product: product
    });
  }, [addToCart]);
  
  // Add selected products to cart - memoized callback
  const addSelectedToCart = useCallback(() => {
    // Only proceed if there are selected products
    if (selectedProducts.length === 0) return;
    
    // Pass the entire array of selected products to addToCart
    addToCart(selectedProducts);
    
    // Show notification for multiple products
    setNotification({
      show: true,
      message: `${selectedProducts.length} products successfully added to cart!`,
      product: null
    });
    
    // Clear selection after processing
    setSelectedProducts([]);
  }, [addToCart, selectedProducts]);

  // Go to fitting room with selected products - memoized callback
  const handleGoToFittingRoom = useCallback(() => {
    // Only proceed if there are selected products
    if (selectedProducts.length === 0) return;
    goToFittingRoom(selectedProducts);
  }, [goToFittingRoom, selectedProducts]);

  // Check if a product is selected - memoized callback
  const isProductSelected = useCallback((productId) => {
    return selectedProducts.some(item => item.id === productId);
  }, [selectedProducts]);

  // Batch render optimization for product cards
  const renderProductCards = useCallback(() => {
    return visibleProducts.map(product => {
      // Callback for this specific product
      const selectThisProduct = () => toggleProductSelection(product);
      const isSelected = isProductSelected(product.id);
      
      return (
        <ProductCard
          key={product.id}
          product={product}
          isSelected={isSelected}
          selectionModeEnabled={selectionModeEnabled}
          onSelect={selectThisProduct}
          onAddToCart={handleAddToCart}
        />
      );
    });
  }, [visibleProducts, toggleProductSelection, isProductSelected, selectionModeEnabled, handleAddToCart]);

  const productCards = useMemo(() => renderProductCards(), [renderProductCards]);

  return (
    <div className="product-container">
      {/* Memoized Notification Component */}
      <Notification notification={notification} />

      {/* Selection bar - only rendered when products are selected */}
      <SelectionBar 
        selectedCount={selectedProducts.length}
        onAddSelectedToCart={addSelectedToCart}
        onGoToFittingRoom={handleGoToFittingRoom}
      />
      
      <div className="product-list">
        {products.length === 0 ? <EmptyState /> : productCards}
        
        {/* Sentinel element for infinite scrolling */}
        {isIntersectionObserverSupported && products.length > 0 && (
          <div id="product-list-sentinel" style={{ height: '20px', width: '100%' }} />
        )}
      </div>
    </div>
  );
}

export default memo(ProductList);