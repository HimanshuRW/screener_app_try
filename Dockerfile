FROM node:18-alpine

WORKDIR /app

# Copy only dependency declarations first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the code
COPY . .

# Expose port and run app
EXPOSE 3000
CMD ["npm", "start"]
