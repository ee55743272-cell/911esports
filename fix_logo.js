const Jimp = require('jimp');

async function removeBlackBackground(imagePath, outputPath) {
  try {
    const image = await Jimp.read(imagePath);
    
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
      const red = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];

      // If the pixel is close to black, make it transparent
      if (red < 40 && green < 40 && blue < 40) {
        this.bitmap.data[idx + 3] = 0; // Set alpha to 0 (transparent)
      }
    });

    await image.writeAsync(outputPath);
    console.log('Successfully removed black background and saved to ' + outputPath);
  } catch (error) {
    console.error('Error processing logo:', error);
  }
}

removeBlackBackground('logo-transparent-final.png', 'logo-transparent-final.png');
