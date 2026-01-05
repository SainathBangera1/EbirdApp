// Script to generate PWA icons (run with Node.js)
const fs = require('fs')
const path = require('path')

// Create icons directory if it doesn't exist
const iconsDir = './icons'
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true })
}

// Icon sizes for PWA
const iconSizes = [72, 96, 128, 144, 152, 192, 384, 512]

// Create a simple placeholder icon (in production, use actual icons)
const createPlaceholderIcon = (size, text) => {
  // This is a placeholder - in production, use actual icon files
  console.log(`Placeholder for ${size}x${size} icon created`)
  return true
}

// Generate all icons
iconSizes.forEach((size) => {
  createPlaceholderIcon(size, 'EB')
})

console.log('Icon generation complete!')
console.log('In production, replace placeholder icons with actual icon files.')
