# TheCode1 Website - Deployment Preparation Script

# This script prepares your website files for deployment

echo "🚀 Preparing TheCode1 Website for Deployment..."

# Create deployment folder
mkdir -p "thecode1-deployment"

# Copy essential files
cp index.html "thecode1-deployment/"
cp styles.css "thecode1-deployment/"
cp script.js "thecode1-deployment/"
cp README.md "thecode1-deployment/"

# Create .gitignore file
echo "# TheCode1 Website
# Deployment files
*.log
*.tmp
.DS_Store
Thumbs.db" > "thecode1-deployment/.gitignore"

# Create GitHub Pages configuration
echo "<!-- TheCode1 Website -->
<!-- AI Development, Web Development, Blockchain Solutions -->
<!-- Contact: softwarehub6427980@gmail.com -->
<!-- Location: KoheNoor Phase 1, Faisalabad, Pakistan -->" > "thecode1-deployment/index.html"

# Add deployment instructions
echo "# TheCode1 Website Deployment

## Quick Deploy Options:

### 1. GitHub Pages (FREE)
1. Create GitHub account
2. Create new repository: 'thecode1-website'
3. Upload all files from this folder
4. Enable GitHub Pages in Settings
5. Access: https://yourusername.github.io/thecode1-website

### 2. Netlify (FREE)
1. Go to netlify.com
2. Drag this entire folder
3. Get instant live URL

### 3. Vercel (FREE)
1. Go to vercel.com
2. Import from GitHub
3. Automatic deployment

## Files Included:
- index.html (Main website)
- styles.css (All styling)
- script.js (Interactive features)
- README.md (Project documentation)

## Features:
✅ Fully Responsive Design
✅ Gmail Integration
✅ Service Card Interactions
✅ Blockchain Development Services
✅ Professional Contact Form
✅ Mobile Optimized

## Contact:
📧 Email: softwarehub6427980@gmail.com
📍 Location: KoheNoor Phase 1, Faisalabad, Pakistan
📱 Phone: +92-319-642-7980

Ready to deploy! 🚀" > "thecode1-deployment/DEPLOYMENT.md"

echo "✅ Files prepared in 'thecode1-deployment' folder"
echo "📁 Ready for upload to GitHub Pages, Netlify, or Vercel"
echo ""
echo "Next steps:"
echo "1. Go to github.com and create new repository"
echo "2. Upload all files from 'thecode1-deployment' folder"
echo "3. Enable GitHub Pages in repository settings"
echo "4. Your website will be live in 5-10 minutes!"
echo ""
echo "🌐 Your live URL will be: https://yourusername.github.io/thecode1-website"
