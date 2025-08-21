#!/bin/bash

# FipMoney Application Startup Script
# This script starts both the backend server and frontend client

echo "🚀 Starting FipMoney Application..."
echo "======================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check if Node.js is installed
if ! command_exists node; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js 18+ first.${NC}"
    exit 1
fi

# Check if npm is installed
if ! command_exists npm; then
    echo -e "${RED}❌ npm is not installed. Please install npm first.${NC}"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version | cut -d 'v' -f 2)
REQUIRED_VERSION="18.0.0"

if ! node -e "process.exit(process.version.slice(1).split('.').map(Number).reduce((a,b,i)=>(a<<8)+b) >= '$REQUIRED_VERSION'.split('.').map(Number).reduce((a,b,i)=>(a<<8)+b) ? 0 : 1)"; then
    echo -e "${RED}❌ Node.js version $NODE_VERSION is not supported. Please install Node.js 18+ first.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js version: $NODE_VERSION${NC}"

# Create logs directory if it doesn't exist
mkdir -p logs

# Function to start server
start_server() {
    echo -e "${BLUE}🔧 Starting Backend Server...${NC}"
    cd server
    
    # Install dependencies if node_modules doesn't exist
    if [ ! -d "node_modules" ]; then
        echo -e "${YELLOW}📦 Installing server dependencies...${NC}"
        npm install
    fi
    
    # Create .env file if it doesn't exist
    if [ ! -f ".env" ]; then
        echo -e "${YELLOW}⚙️ Creating environment configuration...${NC}"
        cp .env.example .env 2>/dev/null || echo "PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000" > .env
    fi
    
    echo -e "${GREEN}🚀 Starting server on port 5000...${NC}"
    npm start &
    SERVER_PID=$!
    echo $SERVER_PID > ../logs/server.pid
    
    cd ..
}

# Function to start client
start_client() {
    echo -e "${BLUE}🔧 Starting Frontend Client...${NC}"
    cd client
    
    # Install dependencies if node_modules doesn't exist
    if [ ! -d "node_modules" ]; then
        echo -e "${YELLOW}📦 Installing client dependencies...${NC}"
        npm install
    fi
    
    echo -e "${GREEN}🚀 Starting client on port 3000...${NC}"
    npm start &
    CLIENT_PID=$!
    echo $CLIENT_PID > ../logs/client.pid
    
    cd ..
}

# Function to check if ports are available
check_ports() {
    if lsof -Pi :5000 -sTCP:LISTEN -t >/dev/null ; then
        echo -e "${YELLOW}⚠️  Port 5000 is already in use. Stopping existing process...${NC}"
        lsof -ti:5000 | xargs kill -9 2>/dev/null || true
        sleep 2
    fi
    
    if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
        echo -e "${YELLOW}⚠️  Port 3000 is already in use. Stopping existing process...${NC}"
        lsof -ti:3000 | xargs kill -9 2>/dev/null || true
        sleep 2
    fi
}

# Function to wait for server to be ready
wait_for_server() {
    echo -e "${YELLOW}⏳ Waiting for server to be ready...${NC}"
    
    for i in {1..30}; do
        if curl -s http://localhost:5000/health > /dev/null 2>&1; then
            echo -e "${GREEN}✅ Server is ready!${NC}"
            return 0
        fi
        sleep 1
        echo -n "."
    done
    
    echo -e "${RED}❌ Server failed to start properly${NC}"
    return 1
}

# Function to cleanup on exit
cleanup() {
    echo -e "\n${YELLOW}🧹 Cleaning up processes...${NC}"
    
    if [ -f "logs/server.pid" ]; then
        SERVER_PID=$(cat logs/server.pid)
        kill $SERVER_PID 2>/dev/null || true
        rm -f logs/server.pid
    fi
    
    if [ -f "logs/client.pid" ]; then
        CLIENT_PID=$(cat logs/client.pid)
        kill $CLIENT_PID 2>/dev/null || true
        rm -f logs/client.pid
    fi
    
    # Kill any remaining processes on ports 3000 and 5000
    lsof -ti:3000 | xargs kill -9 2>/dev/null || true
    lsof -ti:5000 | xargs kill -9 2>/dev/null || true
    
    echo -e "${GREEN}✅ Cleanup completed${NC}"
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Main execution
main() {
    echo -e "${BLUE}🔍 Checking system requirements...${NC}"
    
    # Check and free up ports
    check_ports
    
    # Start server first
    start_server
    
    # Wait for server to be ready
    if wait_for_server; then
        # Start client
        start_client
        
        # Give client time to start
        sleep 5
        
        echo -e "\n${GREEN}🎉 FipMoney Application Started Successfully!${NC}"
        echo -e "${GREEN}======================================"
        echo -e "📱 Frontend: http://localhost:3000"
        echo -e "🌐 Backend:  http://localhost:5000"
        echo -e "📊 Health:   http://localhost:5000/health"
        echo -e "📖 API Docs: http://localhost:5000/api-docs"
        echo -e "======================================${NC}"
        echo -e "${YELLOW}Press Ctrl+C to stop all services${NC}\n"
        
        # Keep script running and monitor processes
        while true; do
            sleep 10
            
            # Check if server is still running
            if ! curl -s http://localhost:5000/health > /dev/null 2>&1; then
                echo -e "${RED}❌ Server appears to be down${NC}"
            fi
            
            # Check if client is still running
            if ! curl -s http://localhost:3000 > /dev/null 2>&1; then
                echo -e "${RED}❌ Client appears to be down${NC}"
            fi
        done
    else
        echo -e "${RED}❌ Failed to start server. Check logs for details.${NC}"
        cleanup
        exit 1
    fi
}

# Run main function
main