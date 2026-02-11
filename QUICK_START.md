# Quick Start Guide for AI Pricing Simplified

## Testing Locally

1. **Using the Node.js server (Quickest method)**:
   ```bash
   cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
   node server.js
   ```
   Then open http://localhost:3000 in your browser.
   
   To share with others on your network:
   - Find your local IP address (run `ifconfig` in Terminal)
   - Share the URL: `http://YOUR_IP_ADDRESS:3000`
   - Others must be on the same network to access

2. **Using Python's built-in server**:
   ```bash
   cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
   python -m SimpleHTTPServer 8000   # Python 2
   # OR
   python -m http.server 8000        # Python 3
   ```
   Then open http://localhost:8000 in your browser.

## Sharing Online (Deploy & Share with Anyone)

### Option 1: Netlify Drop (Easiest, No Account Required)

1. Go to https://app.netlify.com/drop
2. Drag and drop your entire `AI_Pricing_Simplified` folder onto the page
3. Netlify will instantly deploy your site and give you a shareable URL
4. Share this URL with anyone via Teams, WhatsApp, email, etc.

### Option 2: GitHub Pages

1. Create a GitHub repository
2. Push your code to GitHub:
   ```bash
   cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
   git remote add origin https://github.com/YOUR_USERNAME/ai-pricing-simplified.git
   git branch -M main
   git push -u origin main
   ```
3. Enable GitHub Pages in repository settings
4. Share the published URL with anyone

### Option 3: Vercel (Great User Experience)

1. Create a Vercel account
2. Install Vercel CLI: `npm install -g vercel`
3. Deploy:
   ```bash
   cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
   vercel
   ```
4. Share the provided URL with anyone

## For More Detailed Instructions

See the `DEPLOYMENT.md` file for additional deployment options and detailed instructions.