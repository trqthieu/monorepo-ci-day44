# Monorepo CI/CD Exercise - Day 44

Đây là bài tập 3 (Khó) - Full CI/CD Pipeline với Monorepo và Security Scanning.

## 📁 Cấu Trúc Project

```
monorepo-ci/
├── apps/
│   ├── frontend/         # React app
│   ├── backend/          # Node.js/Express API
│   └── admin/            # Vue.js admin panel
├── packages/
│   ├── shared/           # Shared TypeScript types
│   └── ui/               # Shared UI components
└── .github/
    └── workflows/
        ├── ci.yml                # Main CI workflow (TODO: Implement)
        └── security-scan.yml     # Reusable security workflow (TODO: Implement)
```

## 🎯 Yêu Cầu Bài Tập

### 1. Smart CI với Path Filtering
- Chỉ test/build apps bị thay đổi
- Nếu sửa `packages/shared` → test TẤT CẢ apps
- Nếu sửa `apps/frontend` → chỉ test frontend

### 2. Security Scanning
- Scan npm dependencies cho mỗi app
- Scan Docker images cho backend và admin
- Fail pipeline nếu có CRITICAL vulnerabilities

### 3. Artifacts Management
- Upload build output của frontend
- Upload coverage reports cho tất cả apps

### 4. Performance
- Pipeline < 5 phút (với cache)
- Jobs độc lập chạy parallel

### 5. Matrix Strategy
- Test backend trên Node 18, 20, 22

### 6. Reusable Workflows
- Tách security scanning thành reusable workflow

## 🚀 Setup

```bash
# Install dependencies
npm install

# Run apps locally
npm run dev:frontend   # React dev server
npm run dev:backend    # Express API
npm run dev:admin      # Vue dev server

# Test
npm run test:frontend
npm run test:backend
npm run test:admin

# Build
npm run build:frontend
npm run build:backend
npm run build:admin
```

## 📝 TODO - Implement Workflows

### File 1: `.github/workflows/security-scan.yml`
Tạo reusable workflow cho security scanning với:
- Input parameters: app_name, working_directory, scan_docker
- npm audit --audit-level=high
- Trivy scan (nếu scan_docker=true)

### File 2: `.github/workflows/ci.yml`
Tạo main CI workflow với:
- Job `detect-changes`: Dùng dorny/paths-filter@v2
- Jobs cho từng app (conditional dựa vào detect-changes)
- Matrix strategy cho backend (Node 18, 20, 22)
- Call security-scan workflow
- Upload artifacts (build outputs + coverage)

## 🧪 Test Scenarios

### Scenario 1: Sửa Frontend
```bash
# Thay đổi file
echo "// comment" >> apps/frontend/src/App.jsx
git add . && git commit -m "chore: update frontend"
git push

# Expected: Chỉ frontend jobs chạy
# - detect-changes
# - test-frontend
# - build-frontend
# - security-frontend
# Total: ~2m 30s
```

### Scenario 2: Sửa Shared Package
```bash
# Thay đổi shared types
echo "export type NewType = string;" >> packages/shared/src/types.ts
git add . && git commit -m "feat: add new type"
git push

# Expected: TẤT CẢ apps chạy
# - detect-changes
# - test-frontend, test-backend (matrix x3), test-admin (parallel)
# - build-frontend, build-backend, build-admin (parallel)
# - security-backend, security-admin (parallel)
# Total: ~4m 50s
```

## 💡 Tips

1. **Path filtering**: Xem ví dụ trong lesson-day44.md phần "Đáp án Bài 3"
2. **Reusable workflow**: Dùng `workflow_call` trigger
3. **Matrix**: `strategy.matrix.node: [18, 20, 22]`
4. **Conditional jobs**: `if: needs.detect-changes.outputs.backend == 'true'`
5. **Cache**: Dùng `cache: 'npm'` với `cache-dependency-path`

## ✅ Verification

Pipeline hoàn chỉnh khi:
- [ ] Path filtering hoạt động (chỉ chạy jobs cần thiết)
- [ ] Matrix strategy test backend trên 3 Node versions
- [ ] Security scan fail nếu có CRITICAL vulnerabilities
- [ ] Artifacts được upload thành công
- [ ] Pipeline chạy < 5 phút với cache
- [ ] Tất cả jobs pass ✅

## 📚 Reference

Xem file `lesson-day44.md` phần:
- **Đáp Án Bài 3** - Full implementation guide
- **Hướng Dẫn Từng Bước** - Details về từng job
- **Troubleshooting** - Common issues và fixes

Good luck! 🚀
