FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY src 
./src\nCOPY public ./public\nEXPOSE 3000\nCMD ["npm", "start"] 