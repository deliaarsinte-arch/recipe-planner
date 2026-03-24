#!/bin/bash

echo "🧪 Test Infrastructure Verification"
echo "===================================="
echo

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1"
        return 0
    else
        echo -e "${RED}✗${NC} $1 (missing)"
        return 1
    fi
}

check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $1/"
        return 0
    else
        echo -e "${RED}✗${NC} $1/ (missing)"
        return 1
    fi
}

echo "📁 Directory Structure"
echo "---------------------"
check_dir "client/__tests__"
check_dir "server/__tests__/api"
check_dir "server/__tests__/integration"
check_dir "e2e/tests"
check_dir "client/src/test-utils"
check_dir "server/src/test-utils"
echo

echo "📄 Test Files"
echo "-------------"
check_file "client/__tests__/mealPlanning.test.tsx"
check_file "client/__tests__/shoppingList.test.tsx"
check_file "server/__tests__/api/mealPlans.test.ts"
check_file "server/__tests__/api/shoppingLists.test.ts"
check_file "server/__tests__/integration/database.test.ts"
check_file "e2e/tests/mealPlanning.spec.ts"
check_file "e2e/tests/authentication.spec.ts"
echo

echo "⚙️  Configuration Files"
echo "----------------------"
check_file "client/vite.config.ts"
check_file "client/vitest.setup.ts"
check_file "server/vitest.config.ts"
check_file "server/vitest.setup.ts"
check_file "e2e/playwright.config.ts"
check_file "e2e/package.json"
echo

echo "🛠️  Test Utilities"
echo "-----------------"
check_file "client/src/test-utils/test-helpers.tsx"
check_file "client/src/test-utils/mock-data.ts"
check_file "server/src/test-utils/test-helpers.ts"
echo

echo "📚 Documentation"
echo "----------------"
check_file "TESTING.md"
check_file "TEST_SETUP_SUMMARY.md"
check_file ".squad/decisions/inbox/hockney-testing-framework.md"
echo

echo "🔧 CI/CD"
echo "--------"
check_file ".github/workflows/test.yml"
echo

echo "✅ Test Commands Available"
echo "--------------------------"
echo "  npm test              - Run all unit tests"
echo "  npm run test:client   - Run client tests"
echo "  npm run test:server   - Run server tests"
echo "  npm run test:e2e      - Run E2E tests"
echo "  npm run test:watch    - Watch mode"
echo "  npm run test:coverage - Generate coverage"
echo "  npm run test:all      - Run everything"
echo

echo "📊 Test Statistics"
echo "------------------"
CLIENT_TESTS=$(find client/__tests__ -name "*.test.tsx" | wc -l)
SERVER_TESTS=$(find server/__tests__ -name "*.test.ts" | wc -l)
E2E_TESTS=$(find e2e/tests -name "*.spec.ts" | wc -l)
TOTAL_TESTS=$((CLIENT_TESTS + SERVER_TESTS + E2E_TESTS))

echo "  Client tests: $CLIENT_TESTS files"
echo "  Server tests: $SERVER_TESTS files"
echo "  E2E tests: $E2E_TESTS files"
echo "  Total: $TOTAL_TESTS test files"
echo

TOTAL_LINES=$(cat client/__tests__/*.test.tsx server/__tests__/api/*.test.ts server/__tests__/integration/*.test.ts e2e/tests/*.spec.ts 2>/dev/null | wc -l)
echo "  Total lines: ~$TOTAL_LINES"
echo

echo "🎯 Next Steps"
echo "-------------"
echo "1. Install dependencies: npm install --workspaces"
echo "2. For Keaton: Fill in client test implementations"
echo "3. For Fenster: Implement server test helpers and fill in tests"
echo "4. Run tests: npm test"
echo "5. Review TESTING.md for detailed guidance"
echo

echo "✨ Setup Complete!"
