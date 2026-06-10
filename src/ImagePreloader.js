// ImagePreloader.js
// Utility function to preload images

export const preloadImages = (imageArray) => {
    return new Promise((resolve, reject) => {
      let loadedCount = 0;
      const totalImages = imageArray.length;
      
      // Early resolve if no images
      if (totalImages === 0) {
        resolve();
        return;
      }
  
      // Track loading progress
      const trackProgress = () => {
        loadedCount++;
        if (loadedCount === totalImages) {
          resolve();
        }
      };
  
      // Create image objects and start loading
      imageArray.forEach(src => {
        const img = new Image();
        img.onload = trackProgress;
        img.onerror = () => {
          console.error(`Failed to load image: ${src}`);
          trackProgress(); // Still count as processed even if error
        };
        img.src = src;
      });
    });
  };