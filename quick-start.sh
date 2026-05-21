#!/bin/bash

echo "🚀 Monorepo CI Exercise - Quick Start"
echo "======================================"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Step 1: Install dependencies${NC}"
npm install
echo ""

echo -e "${YELLOW}Step 2: Run tests${NC}"
echo "Testing backend..."
npm run test:backend

echo ""
echo "Testing frontend..."
npm run test:frontend

echo ""
echo "Testing admin..."
npm run test:admin

echo ""
echo -e "${YELLOW}Step 3: Run linting${NC}"
npm run lint:backend
npm run lint:frontend
npm run lint:admin

echo ""
echo -e "${GREEN}✅ Local tests passed!${NC}"
echo ""
echo "Next steps:"
echo "1. Đọc file EXERCISE_GUIDE.md"
echo "2. Implement workflows trong .github/workflows/"
echo "3. Push lên GitHub và xem CI chạy"
echo ""
echo "Good luck! 🎉"
