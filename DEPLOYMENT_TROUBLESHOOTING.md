# Deployment Troubleshooting Guide

## Fixing Netlify 403 Error

If you're getting a 403 Forbidden error when deploying to Netlify Drop, try these solutions:

### Solution 1: Use Netlify CLI Instead of Drop

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Log in to Netlify:
   ```bash
   netlify login
   ```

3. Deploy from your local directory:
   ```bash
   cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
   netlify deploy
   ```

4. When prompted, select "Create & configure a new site"
   
5. After testing the draft URL, deploy to production:
   ```bash
   netlify deploy --prod
   ```

### Solution 2: Use GitHub Pages

1. Create a GitHub repository at https://github.com/new
   - Name: `ai-pricing-simplified`
   - Set visibility (public or private)
   - Click "Create repository"

2. Push your code to GitHub:
   ```bash
   cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
   git remote add origin https://github.com/YOUR_USERNAME/ai-pricing-simplified.git
   git branch -M main
   git push -u origin main
   ```

3. Enable GitHub Pages:
   - Go to your repository on GitHub
   - Click "Settings" → "Pages"
   - Under "Source", select "main" branch
   - Click "Save"
   - Wait a few minutes for deployment to complete
   - Your site will be published at `https://YOUR_USERNAME.github.io/ai-pricing-simplified`

### Solution 3: Use Firebase Hosting

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Log in to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project:
   ```bash
   cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
   firebase init
   ```
   - Select "Hosting"
   - Choose a project or create a new one
   - Set "public" directory to "." (current directory)
   - Configure as a single-page app: "No"
   - Set up automatic builds: "No"

4. Deploy to Firebase:
   ```bash
   firebase deploy
   ```

5. Share the provided URL

### Solution 4: Using surge.sh (Simplest Alternative)

1. Install Surge:
   ```bash
   npm install -g surge
   ```

2. Deploy your site:
   ```bash
   cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
   surge
   ```

3. Follow the prompts to create an account if needed
4. Your site will be deployed to a URL like `https://your-random-domain.surge.sh`

## General Troubleshooting Tips

1. **Check File Permissions:**
   - Make sure all files are readable

2. **Verify Index File:**
   - Ensure you have an `index.html` file in the root directory

3. **Check for Relative Paths:**
   - Make sure all links, scripts, and resources use relative paths

4. **Test Local Server First:**
   - Always test on the local server before deploying
   - Run `node server.js` and visit http://localhost:3000

5. **Examine Browser Console:**
   - Check for errors in the browser's developer console
   - Look for 404 errors or script loading failures