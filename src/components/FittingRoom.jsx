import { useState, useEffect, useRef } from 'react';
import './FittingRoom.css';
//shirts
import shirt1 from "../assets/shirt-images/shirt-1.jpeg";
import pant1 from "../assets/pant-images/pant-1.png";



//main images for male dress
import male_dress1_main from "../assets/male/shirt/secondery/1.jpg"
import male_dress2_main from "../assets/male/shirt/secondery/2.jpg"
import male_dress3_main from "../assets/male/shirt/secondery/3.jpg"
import male_dress4_main from "../assets/male/shirt/secondery/4.JPG"
import male_dress5_main from "../assets/male/shirt/secondery/5.JPG"

//secondery images for male dress
import male_shirt1_secondery from "../assets/male/shirt/main/1/1.png"
import male_shirt2_secondery from "../assets/male/shirt/main/2/2.png"
import male_shirt3_secondery from "../assets/male/shirt/main/3/3.png"
import male_shirt4_secondery from "../assets/male/shirt/main/4/4.png"
import male_shirt5_secondery from "../assets/male/shirt/main/5/5.png"

//main images for male dress
import male_pant1_main from "../assets/male/pant/secondery/1.JPG"
import male_pant2_main from "../assets/male/pant/secondery/2.JPG"
import male_pant3_main from "../assets/male/pant/secondery/3.JPG"
import male_pant4_main from "../assets/male/pant/secondery/4.JPG"
import male_pant5_main from "../assets/male/pant/secondery/5.JPG"



//secondery images for male dress
import male_pant1_secondery from "../assets/male/pant/main/1/1.jpg"
import male_pant2_secondery from "../assets/male/pant/main/2/2.png"
import male_pant3_secondery from "../assets/male/pant/main/3/3.png"
import male_pant4_secondery from "../assets/male/pant/main/4/4.png"
import male_pant5_secondery from "../assets/male/pant/main/5/5.png"

//main images for female dress
import female_dress1_main from "../assets/female/dress-image/primary/dress1.jpeg";
import female_dress2_main from "../assets/female/dress-image/primary/dress2.jpeg";
import female_dress3_main from "../assets/female/dress-image/primary/dress3.jpg";
import female_dress4_main from "../assets/female/dress-image/primary/dress4.jpeg";
import female_dress5_main from "../assets/female/dress-image/primary/dress5.jpeg";
import female_dress6_main from "../assets/female/dress-image/primary/dress6.jpeg";


//second images for female dress
import female_dress1 from "../assets/female/dress-image/second/dress1.png";
import female_dress2 from "../assets/female/dress-image/second/dress2.png";
import female_dress3 from "../assets/female/dress-image/second/dress3.png";
import female_dress4 from "../assets/female/dress-image/second/dress4.png";
import female_dress5 from "../assets/female/dress-image/second/dress5.png";
import female_dress6 from "../assets/female/dress-image/second/dress6.png";


// Import background images
import menBackground from "../assets/male/body/body.png"; 
import womenBackground from "../assets/female/body/female.png"; 

function FittingRoom({ selectedProducts, addToCart, returnToProductList }) {
  const [selectedShirt, setSelectedShirt] = useState(null);
  const [selectedPants, setSelectedPants] = useState(null);
  const [selectedDress, setSelectedDress] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [currentDemographic, setCurrentDemographic] = useState(null);
  // Add state for skin tone
  const [skinTone, setSkinTone] = useState('default'); // default, light, medium, dark, deep
  
  // Add loading states
  const [isLoading, setIsLoading] = useState(true);
  const [backgroundLoaded, setBackgroundLoaded] = useState(false);
  const [productsLoaded, setProductsLoaded] = useState(false);
  
  // Add presets state
  const [presets, setPresets] = useState([
    { id: 1, name: 'Default', skinTone: 'default' },
    { id: 2, name: 'Light Skin', skinTone: 'light' },
    { id: 3, name: 'Medium Skin', skinTone: 'medium' },
    { id: 4, name: 'Tan Skin', skinTone: 'tan' }
  ]);

  // Add dropdown state
  const [isPresetDropdownOpen, setIsPresetDropdownOpen] = useState(false);
  const presetDropdownRef = useRef(null);
  
  // New preset form state
  const [showPresetForm, setShowPresetForm] = useState(false);
  const [newPresetName, setNewPresetName] = useState('');
  
  const products = [
    // Men's clothing - Updated with images array instead of single image
    { 
      id: 1, 
      name: 'Men\'s Casual Shirt', 
      price: 39.99, 
      images: [male_dress1_main,  male_shirt1_secondery], // Now using an array of images
      category: 'shirt', 
      demographic: 'men', 
      ageRange: '20-40' 
    },
     { 
      id: 11, 
      name: 'Men\'s Casual Shirt2', 
      price: 39.99, 
      images: [male_dress2_main,  male_shirt2_secondery], // Now using an array of images
      category: 'shirt', 
      demographic: 'men', 
      ageRange: '20-40' 
    },  { 
      id: 13, 
      name: 'Men\'s Casual Shirt3', 
      price: 39.99, 
      images: [male_dress3_main,  male_shirt3_secondery], // Now using an array of images
      category: 'shirt', 
      demographic: 'men', 
      ageRange: '20-40' 
    },  { 
      id: 14, 
      name: 'Men\'s Casual Shirt4', 
      price: 39.99, 
      images: [male_dress4_main,  male_shirt4_secondery], // Now using an array of images
      category: 'shirt', 
      demographic: 'men', 
      ageRange: '20-40' 
    },  { 
      id: 15, 
      name: 'Men\'s Casual Shirt5', 
      price: 39.99, 
      images: [male_dress5_main,  male_shirt5_secondery], // Now using an array of images
      category: 'shirt', 
      demographic: 'men', 
      ageRange: '20-40' 
    },
  
    { 
      id: 21, 
      name: 'Men\'s Dress Pants', 
      price: 69.99, 
      images: [male_pant1_main, male_pant1_secondery], 
      category: 'pant', 
      demographic: 'men', 
      ageRange: '40+' 
    },{ 
      id: 22, 
      name: 'Men\'s Dress Pants2', 
      price: 69.99, 
      images: [male_pant2_main,  male_pant2_secondery], 
      category: 'pant', 
      demographic: 'men', 
      ageRange: '40+' 
    },{ 
      id: 23, 
      name: 'Men\'s Dress Pants3', 
      price: 69.99, 
      images: [male_pant3_main,  male_pant3_secondery], 
      category: 'pant', 
      demographic: 'men', 
      ageRange: '40+' 
    },{ 
      id: 24, 
      name: 'Men\'s Dress Pants4', 
      price: 69.99, 
      images: [male_pant4_main, male_pant4_secondery], 
      category: 'pant', 
      demographic: 'men', 
      ageRange: '40+' 
    },
    { 
      id: 25, 
      name: 'Men\'s Dress Pants5', 
      price: 69.99, 
      images: [male_pant5_main,  male_pant5_secondery], 
      category: 'pant', 
      demographic: 'men', 
      ageRange: '40+' 
    },
    
  { 
       id: 3, 
       name: 'Women\'s Wedding Dress', 
       price: 79.99, 
       images: [female_dress4_main,female_dress4], 
       category: 'dress', 
       demographic: 'women', 
       ageRange: '40+' 
     },
     { 
       id: 4, 
       name: 'Women\'s Night Dress', 
       price: 79.99, 
       images: [female_dress2_main,female_dress2], 
       category: 'dress', 
       demographic: 'women', 
       ageRange: '40+' 
     },
     { 
       id: 5, 
       name: 'Women\'s Party Dress', 
       price: 79.99, 
       images: [female_dress3_main,female_dress3], 
       category: 'dress', 
       demographic: 'women', 
       ageRange: '40+' 
     },
     { 
       id: 6, 
       name: 'Women\'s Party Dress2', 
       price: 79.99, 
       images: [female_dress1_main,female_dress1], 
       category: 'dress', 
       demographic: 'women', 
       ageRange: '40+' 
     },
     { 
       id: 7, 
       name: 'Women\'s Party Dress3', 
       price: 79.99, 
       images: [female_dress5_main,female_dress5], 
       category: 'dress', 
       demographic: 'women', 
       ageRange: '40+' 
     },
     { 
       id: 8, 
       name: 'Women\'s Party Dress4', 
       price: 79.99, 
       images: [female_dress6_main,female_dress6], 
       category: 'dress', 
       demographic: 'women', 
       ageRange: '40+' 
     }
  ];

  // Load presets from localStorage on component mount
  useEffect(() => {
    const savedPresets = localStorage.getItem('fittingRoomPresets');
    if (savedPresets) {
      setPresets(JSON.parse(savedPresets));
    }
  }, []);

  // Save presets to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('fittingRoomPresets', JSON.stringify(presets));
  }, [presets]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (presetDropdownRef.current && !presetDropdownRef.current.contains(event.target)) {
        setIsPresetDropdownOpen(false);
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [presetDropdownRef]);

  // Check if both background and products are loaded
  useEffect(() => {
    if (backgroundLoaded && productsLoaded) {
      // Give a small delay before hiding the loader for a smoother transition
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }
  }, [backgroundLoaded, productsLoaded]);

  // Process selected products on component mount to handle multiple images
  useEffect(() => {
    setIsLoading(true); // Start loading when component mounts or selectedProducts changes
    
    // Process images first - extract thumbnail and model images for each product
    const processedProducts = selectedProducts.map(product => {
      // For products with images array, use first for thumbnail and second for model
      if (product.images && product.images.length >= 2) {
        return {
          ...product,
          thumbnailImage: product.images[0],  // First image for selection area
          modelImage: product.images[1]       // Second image for model view
        };
      } 
      // For products with just images[0] but no second image
      else if (product.images && product.images.length === 1) {
        return {
          ...product,
          thumbnailImage: product.images[0],  // Use first image for both
          modelImage: product.images[0]
        };
      }
      // For products with single image property
      else {
        return {
          ...product,
          thumbnailImage: product.image,      // Use same image for both
          modelImage: product.image
        };
      }
    });
    
    // Find shirts, pants, and dresses from processed products
    const shirts = processedProducts.filter(product => 
      product.category.toLowerCase() === 'shirt');
    
    const pants = processedProducts.filter(product => 
      product.category.toLowerCase() === 'pant');
    
    const dresses = processedProducts.filter(product => 
      product.category.toLowerCase() === 'dress');
    
    // Set initial selections if available
    if (shirts.length > 0) {
      setSelectedShirt(shirts[0]);
      setCurrentDemographic(shirts[0].demographic);
    }
    if (pants.length > 0) {
      setSelectedPants(pants[0]);
      if (!shirts.length) setCurrentDemographic(pants[0].demographic);
    }
    if (dresses.length > 0) {
      setSelectedDress(dresses[0]);
      setCurrentDemographic(dresses[0].demographic);
      // Clear shirt and pants when a dress is selected
      setSelectedShirt(null);
      setSelectedPants(null);
    }
    
    // Simulate product images loading
    const timer = setTimeout(() => {
      setProductsLoaded(true);
    }, 1500); // Simulate 1.5s loading for products
    
    return () => clearTimeout(timer);
  }, [selectedProducts]);
  
  // Effect to simulate background loading
  useEffect(() => {
    if (currentDemographic) {
      // Reset background loaded state when demographic changes
      setBackgroundLoaded(false);
      
      // Simulate background image loading
      const bgTimer = setTimeout(() => {
        setBackgroundLoaded(true);
      }, 2000); // Simulate 2s loading for background
      
      return () => clearTimeout(bgTimer);
    }
  }, [currentDemographic]);
// Updated recommendations logic that preserves recommendations after selecting a recommended item
useEffect(() => {
  // Don't run if no products are available
  if (!selectedProducts.length) return;
  
  // Get all shirts, pants, and dresses from products list for recommendations
  const allShirts = products.filter(product => 
    product.category.toLowerCase() === 'shirt');
  
  const allPants = products.filter(product => 
    product.category.toLowerCase() === 'pant');
  
  const allDresses = products.filter(product => 
    product.category.toLowerCase() === 'dress');
  
  let newRecommendations = [];
  
  // CASE 1: If user has selected a dress, recommend ONLY other dresses
  if (selectedDress) {
    // Filter out the currently selected dress
    const otherDresses = allDresses.filter(dress => dress.id !== selectedDress.id);
    
    if (otherDresses.length > 0) {
      newRecommendations = otherDresses.map(item => ({
        ...item,
        message: `You might also like this ${item.name}!`,
        image: item.images && item.images.length > 0 ? item.images[0] : item.image
      }));
    }
  }
  // CASE 2: If user has selected a shirt but NO pants, recommend ONLY pants
  else if (selectedShirt && !selectedPants) {
    if (allPants.length > 0) {
      newRecommendations = allPants.map(item => ({
        ...item,
        message: `These ${item.name} would go well with your selected shirt!`,
        image: item.images && item.images.length > 0 ? item.images[0] : item.image
      }));
    }
  }
  // CASE 3: If user has selected pants but NO shirt, recommend ONLY shirts
  else if (selectedPants && !selectedShirt) {
    if (allShirts.length > 0) {
      newRecommendations = allShirts.map(item => ({
        ...item,
        message: `This ${item.name} would complement your selected pants!`,
        image: item.images && item.images.length > 0 ? item.images[0] : item.image
      }));
    }
  }
  // CASE 4: If user has selected BOTH shirt AND pants, recommend both shirts and pants
  else if (selectedShirt && selectedPants) {
    // Recommend other shirts
    const otherShirts = allShirts.filter(shirt => shirt.id !== selectedShirt.id);
    const otherPants = allPants.filter(pant => pant.id !== selectedPants.id);
    
    const shirtRecommendations = otherShirts.map(item => ({
      ...item,
      message: `Try this ${item.name} with your selected pants!`,
      image: item.images && item.images.length > 0 ? item.images[0] : item.image
    }));
    
    const pantRecommendations = otherPants.map(item => ({
      ...item,
      message: `These ${item.name} would also look great with your shirt!`,
      image: item.images && item.images.length > 0 ? item.images[0] : item.image
    }));
    
    // Combine shirt and pant recommendations
    newRecommendations = [...shirtRecommendations, ...pantRecommendations];
  }
  
  setRecommendations(newRecommendations);
}, [selectedShirt, selectedPants, selectedDress, selectedProducts, products]);

  const handleAddToCart = () => {
    let addedItems = [];
    
    if (selectedDress) {
      addToCart(selectedDress);
      addedItems.push(selectedDress.name);
    } else {
      if (selectedShirt) {
        addToCart(selectedShirt);
        addedItems.push(selectedShirt.name);
      }
      
      if (selectedPants) {
        addToCart(selectedPants);
        addedItems.push(selectedPants.name);
      }
    }
    
    if (addedItems.length > 0) {
      alert(`Added ${addedItems.join(' and ')} to cart!`);
    } else {
      alert('Please select items to add to cart');
    }
  };

  const calculateTotal = () => {
    let total = 0;
    if (selectedDress) {
      total += selectedDress.price;
    } else {
      if (selectedShirt) total += selectedShirt.price;
      if (selectedPants) total += selectedPants.price;
    }
    return total.toFixed(2);
  };

  const addRecommendedItem = (item) => {
    // Add thumbnailImage and modelImage to the recommended item properly using the images array
    const enhancedItem = {
      ...item,
      thumbnailImage: item.images && item.images.length > 0 ? item.images[0] : (item.image || '/api/placeholder/200/200'),
      modelImage: item.images && item.images.length > 1 ? item.images[1] : (item.images?.[0] || item.image || '/api/placeholder/200/200')
    };
    
    if (item.category.toLowerCase() === 'dress') {
      // For dresses, clear shirt and pants selections
      setSelectedDress(enhancedItem);
      setSelectedShirt(null);
      setSelectedPants(null);
      setCurrentDemographic(item.demographic);
    } else if (item.category.toLowerCase() === 'shirt') {
      // For shirts, just update the shirt selection, keep pants if any
      setSelectedShirt(enhancedItem);
      setSelectedDress(null); // Clear dress selection
      setCurrentDemographic(item.demographic);
    } else if (item.category.toLowerCase() === 'pant') {
      // For pants, just update the pants selection, keep shirt if any
      setSelectedPants(enhancedItem);
      setSelectedDress(null); // Clear dress selection
      if (!selectedShirt) setCurrentDemographic(item.demographic);
    }
  };

  // Filter and process shirts, pants and dresses from selected products
  const processWithImages = (product) => {
    // Check if images array exists and has at least one image
    if (product.images && product.images.length > 0) {
      return {
        ...product,
        thumbnailImage: product.images[0],
        modelImage: product.images.length > 1 ? product.images[1] : product.images[0]
      };
    }
    // Fall back to single image property
    return {
      ...product,
      thumbnailImage: product.image,
      modelImage: product.image
    };
  };
  
  const shirts = selectedProducts
    .filter(product => product.category.toLowerCase() === 'shirt')
    .map(processWithImages);
  
  const pants = selectedProducts
    .filter(product => product.category.toLowerCase() === 'pant')
    .map(processWithImages);
  
  const dresses = selectedProducts
    .filter(product => product.category.toLowerCase() === 'dress')
    .map(processWithImages);

  const handleDressSelection = (dress) => {
    setSelectedDress(dress);
    // Clear shirt and pants when a dress is selected
    setSelectedShirt(null);
    setSelectedPants(null);
    setCurrentDemographic(dress.demographic);
  };

  const handleShirtOrPantSelection = (item) => {
    // Clear dress selection when a shirt or pant is selected
    setSelectedDress(null);
    
    if (item.category.toLowerCase() === 'shirt') {
      setSelectedShirt(item);
      setCurrentDemographic(item.demographic);
    } else if (item.category.toLowerCase() === 'pant') {
      setSelectedPants(item);
      if (!selectedShirt) setCurrentDemographic(item.demographic);
    }
  };

  // Get the CSS filter for the selected skin tone
  const getSkinToneFilter = () => {
    switch(skinTone) {
      case 'light':
        return 'brightness(1.2) saturate(0.8) hue-rotate(0deg)';
      case 'medium':
        return 'brightness(1) saturate(1.1) hue-rotate(10deg)';
      case 'olive':
        return 'brightness(0.95) saturate(1.2) hue-rotate(20deg)';
      case 'tan':
        return 'brightness(0.9) saturate(1.3) hue-rotate(15deg)';
      case 'brown':
        return 'brightness(0.8) saturate(1.2) hue-rotate(0deg)';
      case 'dark':
        return 'brightness(0.7) saturate(1.1) hue-rotate(-10deg)';
      case 'deep':
        return 'brightness(0.6) saturate(1) hue-rotate(-15deg)';
      default:
        return 'none'; // Default - no filter
    }
  };

  // Determine which background image to use based on demographic
  const getBackgroundImage = () => {
    if (currentDemographic === 'men') {
      return menBackground;
    } else if (currentDemographic === 'women') {
      return womenBackground;
    }
    return null; // Default or kids can have null background
  };
  
  // Toggle preset dropdown visibility
  const togglePresetDropdown = () => {
    setIsPresetDropdownOpen(!isPresetDropdownOpen);
    // Close preset form if it's open
    if (showPresetForm) {
      setShowPresetForm(false);
    }
  };
  
  // Handle saving a new preset
  const saveNewPreset = () => {
    if (newPresetName.trim() === '') {
      alert('Please enter a name for your preset');
      return;
    }
    
    // Create a new preset with the current skin tone
    const newPreset = {
      id: Date.now(), // Use timestamp as a simple unique ID
      name: newPresetName,
      skinTone: skinTone
    };
    
    // Add the new preset to the presets array
    setPresets([...presets, newPreset]);
    
    // Reset form
    setNewPresetName('');
    setShowPresetForm(false);
  };
  
  // Apply a preset
  const applyPreset = (preset) => {
    setSkinTone(preset.skinTone);
    setIsPresetDropdownOpen(false); // Close the dropdown after selection
  };
  
  // Delete a preset
  const deletePreset = (presetId) => {
    const updatedPresets = presets.filter(preset => preset.id !== presetId);
    setPresets(updatedPresets);
  };

  // Find the currently selected preset
  const getCurrentPresetName = () => {
    const currentPreset = presets.find(preset => preset.skinTone === skinTone);
    return currentPreset ? currentPreset.name : "Select a preset";
  };

  return (
    <div className="fitting-room-container">
      <h1>Virtual Fitting Room</h1>
      
      {/* Loading Overlay */}
      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <p>Loading your fitting room experience...</p>
          <div className="loading-progress">
            <div className="loading-bar">
              <div 
                className="loading-bar-fill" 
                style={{ 
                  width: `${(backgroundLoaded ? 50 : 0) + (productsLoaded ? 50 : 0)}%` 
                }}
              ></div>
            </div>
            <p>{backgroundLoaded ? "Background loaded" : "Loading background..."}</p>
            <p>{productsLoaded ? "Products loaded" : "Loading products..."}</p>
          </div>
        </div>
      )}
      
      {/* Main content - will be shown when loading is complete */}
      <div className={`fitting-room-content ${isLoading ? 'hidden' : 'visible'}`}>
      <div className="model-view">
  {/* New wrapper div for scaling the model */}
  <div 
    className="model-scaling-wrapper"
    style={{ 
      transform: `scale(${selectedShirt ? 1.15 : 1})`, 
      transformOrigin: 'center center',
      transition: 'transform 0.3s ease'
    }}
  >
    <div 
      className={`model-placeholder ${!selectedShirt && selectedPants ? 'pants-only' : ''} ${selectedShirt && !selectedPants ? 'shirt-only' : ''} ${selectedShirt && selectedPants ? 'full-outfit' : ''}`}
      style={{ position: 'relative' }}
    >
      {/* Background image based on demographic with skin tone filter */}
      {getBackgroundImage() && (
        <div 
          className="model-background"
          style={{
            backgroundImage: `url(${getBackgroundImage()})`,
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: getSkinToneFilter() // Apply the skin tone filter
          }}
        />
      )}
      
      {/* Overlay divs to hide parts of the model */}
     {/* Replace your current overlay divs with these enhanced ones */}
<div className="model-overlay top-overlay">
  <div className="overlay-content">
    <span className="add-icon">+</span>
    <p>Add a shirt to complete your outfit</p>
    {shirts.length > 0 && (
      <button 
        className="overlay-recommend-btn"
        onClick={() => handleShirtOrPantSelection(shirts[0])}
      >
        Add a shirt
      </button>
    )}
  </div>
</div>

<div className="model-overlay bottom-overlay">
  <div className="overlay-content">
    <span className="add-icon">+</span>
    <p>Add pants to see a complete outfit</p>
    {pants.length > 0 && (
      <button 
        className="overlay-recommend-btn"
        onClick={() => handleShirtOrPantSelection(pants[0])}
      >
        Add pants
      </button>
    )}
  </div>
</div>
      
      {selectedDress ? (
        <img 
          src={selectedDress.modelImage} 
          alt={selectedDress.name} 
          className="selected-dress"
        />
      ) : (
        <>
          {selectedPants && (
            <img 
              src={selectedPants.modelImage} 
              alt={selectedPants.name} 
              className="selected-pants"
            />
          )}
          {selectedShirt && (
            <img 
              src={selectedShirt.modelImage} 
              alt={selectedShirt.name} 
              className="selected-shirt"
            />
          )}
        </>
      )}
      {!selectedShirt && !selectedPants && !selectedDress && (
        <div className="placeholder-text"></div>
      )}
    </div>
  </div>
</div>
        
        {/* Model Presets Section - Updated with dropdown */}
        <div className="model-presets-section">
          <h3>Model Presets</h3>
          
          {/* Preset Dropdown */}
          <div className="preset-dropdown-container" ref={presetDropdownRef}>
            <button 
              className="preset-dropdown-btn" 
              onClick={togglePresetDropdown}
            >
              {getCurrentPresetName()} ▼
            </button>
            
            {isPresetDropdownOpen && (
              <div className="preset-dropdown-content">
                {presets.map(preset => (
                  <div key={preset.id} className="preset-dropdown-item">
                    <button 
                      className={`preset-btn ${skinTone === preset.skinTone ? 'active' : ''}`}
                      onClick={() => applyPreset(preset)}
                    >
                      {preset.name}
                    </button>
                    <button 
                      className="delete-preset-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        deletePreset(preset.id);
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
                
                {/* Add new preset option */}
                <div className="preset-dropdown-item add-preset">
                  {showPresetForm ? (
                    <div className="new-preset-form">
                      <input
                        type="text"
                        placeholder="Enter preset name"
                        value={newPresetName}
                        onChange={(e) => setNewPresetName(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                      />
                      <div className="preset-form-buttons">
                        <button onClick={saveNewPreset}>Save</button>
                        <button onClick={() => setShowPresetForm(false)}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <button 
                      className="create-preset-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowPresetForm(true);
                      }}
                    >
                      + Save Current Skin Tone
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Skin Tone Controls */}
        <div className="skin-tone-selector">
          <h3>Choose Skin Tone</h3>
          <div className="skin-tone-options">
            <button 
              className={`skin-tone-btn default ${skinTone === 'default' ? 'active' : ''}`}
              onClick={() => setSkinTone('default')}
              title="Default"
            />
            <button 
              className={`skin-tone-btn light ${skinTone === 'light' ? 'active' : ''}`}
              onClick={() => setSkinTone('light')}
              title="Light"
            />
            <button 
              className={`skin-tone-btn medium ${skinTone === 'medium' ? 'active' : ''}`}
              onClick={() => setSkinTone('medium')}
              title="Medium"
            />
            <button 
              className={`skin-tone-btn olive ${skinTone === 'olive' ? 'active' : ''}`}
              onClick={() => setSkinTone('olive')}
              title="Olive"
            />
            <button 
              className={`skin-tone-btn tan ${skinTone === 'tan' ? 'active' : ''}`}
              onClick={() => setSkinTone('tan')}
              title="Tan"
            />
            <button 
              className={`skin-tone-btn brown ${skinTone === 'brown' ? 'active' : ''}`}
              onClick={() => setSkinTone('brown')}
              title="Brown"
            />
            <button 
              className={`skin-tone-btn dark ${skinTone === 'dark' ? 'active' : ''}`}
              onClick={() => setSkinTone('dark')}
              title="Dark"
            />
            <button 
              className={`skin-tone-btn deep ${skinTone === 'deep' ? 'active' : ''}`}
              onClick={() => setSkinTone('deep')}
              title="Deep"
            />
          </div>
        </div>
      
        <div className="selection-area">
          {/* Only show dress selection area if dresses are available */}
          {dresses.length > 0 && (
            <div className="item-selection">
              <h2>Dresses</h2>
              <div className="items-container">
                {dresses.map(dress => (
                  <div 
                    key={dress.id} 
                    className={`item ${selectedDress?.id === dress.id ? 'selected' : ''}`}
                    onClick={() => handleDressSelection(dress)}
                  >
                    <img src={dress.thumbnailImage} alt={dress.name} />
                    <p>{dress.name}</p>
                    <p>${dress.price.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Only show shirt and pants selection if there are shirts or pants */}
          {(shirts.length > 0 || pants.length > 0) && (
            <>
              {shirts.length > 0 && (
                <div className="item-selection">
                  <h2>Shirts</h2>
                  <div className="items-container">
                    {shirts.map(shirt => (
                      <div 
                        key={shirt.id} 
                        className={`item ${selectedShirt?.id === shirt.id ? 'selected' : ''}`}
                        onClick={() => handleShirtOrPantSelection(shirt)}
                      >
                        <img src={shirt.thumbnailImage} alt={shirt.name} />
                        <p>{shirt.name}</p>
                        <p>${shirt.price.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {pants.length > 0 && (
                <div className="item-selection">
                  <h2>Pants</h2>
                  <div className="items-container">
                    {pants.map(pant => (
                      <div 
                        key={pant.id} 
                        className={`item ${selectedPants?.id === pant.id ? 'selected' : ''}`}
                        onClick={() => handleShirtOrPantSelection(pant)}
                      >
                        <img src={pant.thumbnailImage} alt={pant.name} />
                        <p>{pant.name}</p>
                        <p>${pant.price.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
        
   {/* Recommendations section - Enhanced with horizontal scrolling */}
{recommendations.length > 0 && (
  <div className="recommendations-section">
    <h2>Recommended for your outfit</h2>
    
    <div className="recommendations-scroll-container">
      <button 
        className="scroll-arrow left-arrow" 
        onClick={(e) => {
          const container = e.target.parentNode.querySelector('.recommendations-container');
          container.scrollBy({ left: -300, behavior: 'smooth' });
        }}
      >
        &lt;
      </button>
      
      <div className="recommendations-container">
        {recommendations.map(item => (
          <div 
            key={item.id} 
            className="recommended-item"
            onClick={() => addRecommendedItem(item)}
          >
            <img src={item.image} alt={item.name} />
            <p className="item-name">{item.name}</p>
            <p className="item-price">${item.price.toFixed(2)}</p>
            <p className="recommendation-message">{item.message}</p>
            <button 
              className="add-recommendation-btn"
              onClick={(e) => {
                e.stopPropagation();
                addRecommendedItem(item);
              }}
            >
              Try this
            </button>
          </div>
        ))}
      </div>
      
      <button 
        className="scroll-arrow right-arrow" 
        onClick={(e) => {
          const container = e.target.parentNode.querySelector('.recommendations-container');
          container.scrollBy({ left: 300, behavior: 'smooth' });
        }}
      >
        &gt;
      </button>
    </div>
  </div>
)}
        <div className="action-buttons">
          <div className="total-price">
            <p>Total: ${calculateTotal()}</p>
          </div>
          <button className="add-to-cart-btn" onClick={handleAddToCart}>Add to Cart</button>
          <button className="return-btn" onClick={returnToProductList}>Return</button>
        </div>
      </div>
    </div>
  );
}

export default FittingRoom;