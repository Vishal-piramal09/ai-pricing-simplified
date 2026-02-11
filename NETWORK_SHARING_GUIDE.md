# Quick Network Sharing Guide

The AI Pricing Simplified prototype is currently running at http://localhost:3000 on your computer.

## Share Within Your Office Network

Your colleagues can access the prototype by using this link:

```
http://10.23.104.31:3000
```

**Requirements:**
- Colleagues must be connected to the same network as you
- Your computer must remain on with the server running
- The server is already running at http://localhost:3000

## Test Before Sharing

1. Try accessing the prototype yourself from another device (phone, tablet) connected to the same network using the link above.

2. If it doesn't work, check that:
   - Your computer's firewall allows incoming connections on port 3000
   - You're on the same network as the device you're testing with

## Keep Server Running

The Node.js server must remain running for others to access the prototype. If you need to restart it:

```bash
cd /Users/vishal.dubey2/Desktop/AI_Pricing_Simplified
node server.js
```

## Pages Available

Share these specific URLs with your colleagues for direct access:

- Home page: http://10.23.104.31:3000/
- RM Interface: http://10.23.104.31:3000/rm-interface.html
- Approver Interface: http://10.23.104.31:3000/approver-interface.html
- Test Page: http://10.23.104.31:3000/test.html

## Need An Internet-Accessible Link?

If you need to share with people outside your network, refer to SHARING_INSTRUCTIONS.md for online deployment options using:
- Surge.sh (Recommended)
- GitHub Pages
- Other hosting options