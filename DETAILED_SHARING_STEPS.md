# Detailed Sharing Instructions

This guide provides specific steps for sharing your AI Pricing Prototype with others.

## Step 1: Share Locally (Already Working)
Your prototype is running at http://localhost:3000 and available to colleagues at http://10.23.104.31:3000

## Step 2: Keep Server Running (Detailed Instructions)

For the local sharing option (http://10.23.104.31:3000) to continue working:

1. **Keep your computer turned on** - The server runs on your machine, so it must remain powered on
   
2. **Prevent your computer from sleeping:**
   - Go to System Preferences → Battery (or Energy Saver)
   - Set "Turn display off after" to a longer time or "Never"
   - Uncheck "Put hard disks to sleep when possible"
   
3. **If the terminal window is closed or you restart:**
   - Open a new Terminal
   - Run this command to restart the server:
     ```
     cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
     node server.js
     ```

4. **To verify the server is running:**
   - You should see "Server running at http://localhost:3000/" in the terminal
   - Visit http://localhost:3000 in your browser to confirm it works

## Step 3: Deploy Online (For Sharing Beyond Your Network)

For sharing with anyone, anywhere (not just your office network), follow these steps:

### Option A: Deploy to Surge.sh (Easiest, ~5 minutes)

1. Open a new Terminal window (don't close the current one running your server)

2. Run these commands:
   ```
   cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
   surge
   ```

3. When prompted:
   - Enter your email address
   - Create a password
   - Press Enter to accept the default project path
   - Either accept the randomly generated domain or type your preferred subdomain

4. You'll get a URL like `https://something-random.surge.sh`

5. Share this URL with anyone, anywhere (Teams, WhatsApp, email)

### Option B: Deploy to GitHub Pages (~10 minutes)

1. Create a GitHub account if you don't have one at https://github.com/join

2. Create a new repository at https://github.com/new
   - Name: `ai-pricing-simplified`
   - Description: "AI Pricing Prototype"
   - Choose Public or Private visibility
   - Click "Create repository"

3. Push your code (in a new Terminal):
   ```
   cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
   git remote add origin https://github.com/YOUR_USERNAME/ai-pricing-simplified.git
   git branch -M main
   git push -u origin main
   ```
   - You'll need to enter your GitHub username and password or token

4. In your browser, go to your GitHub repository
   - Click "Settings" (tab near the top)
   - Scroll down to "GitHub Pages" section (or click "Pages" in the left sidebar)
   - Under "Source", select "Deploy from a branch"
   - Select "main" branch and "/ (root)" folder
   - Click "Save"

5. Wait 2-3 minutes for deployment
   - Refresh the GitHub Pages section to see your site URL
   - It will be something like `https://YOUR_USERNAME.github.io/ai-pricing-simplified`

6. Share this URL with anyone

## Support

If you need more detailed instructions or encounter issues:
- See DEPLOYMENT_TROUBLESHOOTING.md for common issues
- See SHARING_INSTRUCTIONS.md for alternative options