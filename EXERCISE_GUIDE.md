# 📝 Hướng Dẫn Làm Bài Tập 3 - Full CI/CD Monorepo

## 🎯 Mục Tiêu

Implement full CI pipeline cho monorepo với:
- ✅ Smart path filtering (chỉ chạy jobs cần thiết)
- ✅ Matrix strategy (test backend trên Node 18, 20, 22)
- ✅ Reusable workflows (security scanning)
- ✅ Docker build & push
- ✅ Security scanning (npm audit + Trivy)
- ✅ Artifacts upload (build outputs + coverage)

## 📂 Cấu Trúc Project Đã Có Sẵn

```
monorepo-ci/
├── apps/
│   ├── backend/          ✅ Express API (có tests + Dockerfile)
│   ├── frontend/         ✅ React app (có tests)
│   └── admin/            ✅ Vue admin (có tests + Dockerfile)
├── packages/
│   ├── shared/           ✅ Shared utilities
│   └── ui/               ✅ UI components library
└── .github/workflows/
    ├── ci.yml            ⚠️  TODO - Main workflow
    └── security-scan.yml ⚠️  TODO - Reusable workflow
```

## 🚀 Bước Làm Bài

### Bước 1: Test Project Locally

Trước khi implement CI, test xem project chạy được không:

```bash
cd monorepo-ci

# Install dependencies
npm install

# Test từng app
npm run test:backend    # Should pass 4 tests
npm run test:frontend   # Should pass 3 tests
npm run test:admin      # Should pass 4 tests

# Lint
npm run lint:backend
npm run lint:frontend
npm run lint:admin

# Build
npm run build:backend
npm run build:frontend
npm run build:admin
```

**Expected:** Tất cả tests pass ✅

---

### Bước 2: Implement Reusable Security Workflow

File: `.github/workflows/security-scan.yml`

**TODO locations trong file:**
1. `workflow_call` trigger với inputs
2. `defaults.run.working-directory`
3. Setup Node.js với cache
4. Install dependencies + npm audit
5. Conditional Docker scan với Trivy

**Hints:**
- Xem lesson-day44.md phần "Đáp Án Bài 3 - Bước 1"
- Input parameters: app_name, working_directory, scan_docker
- Cache path: `${{ inputs.working_directory }}/package-lock.json`
- Trivy image: `ghcr.io/${{ github.repository }}/${{ inputs.app_name }}:${{ github.sha }}`

**Test reusable workflow:**
```bash
# Trigger manually để test
gh workflow run security-scan.yml
```

---

### Bước 3: Implement Path Filtering

File: `.github/workflows/ci.yml` - Job `detect-changes`

**TODO locations:**
1. Define outputs cho frontend, backend, admin
2. Dùng `dorny/paths-filter@v2` action
3. Define filters cho từng app

**Path filter logic:**
- `apps/frontend/**` changes → trigger frontend jobs
- `apps/backend/**` changes → trigger backend jobs
- `packages/**` changes → trigger TẤT CẢ apps (vì all apps depend on packages)

**Hints:**
```yaml
outputs:
  frontend: ${{ steps.filter.outputs.frontend }}

filters: |
  frontend:
    - 'apps/frontend/**'
    - 'packages/**'
```

---

### Bước 4: Implement Frontend Jobs

**Jobs:** `test-frontend`, `build-frontend`

**TODO locations:**
1. Add conditional: `if: needs.detect-changes.outputs.frontend == 'true'`
2. Setup Node.js với cache (cache-dependency-path)
3. Install + lint + test
4. Upload coverage artifact
5. Build + upload build artifact

**Cache optimization:**
```yaml
cache-dependency-path: apps/frontend/package-lock.json
```

---

### Bước 5: Implement Backend Jobs với Matrix

**Jobs:** `test-backend`, `build-backend`, `security-backend`

**TODO locations:**
1. Matrix strategy: `matrix.node: [18, 20, 22]`
2. Use matrix version: `node-version: ${{ matrix.node }}`
3. Upload coverage chỉ từ 1 matrix job: `if: matrix.node == 20`
4. Docker build & push
5. Call reusable security workflow

**Matrix example:**
```yaml
strategy:
  matrix:
    node: [18, 20, 22]

steps:
  - uses: actions/setup-node@v4
    with:
      node-version: ${{ matrix.node }}
```

**Call reusable workflow:**
```yaml
security-backend:
  needs: build-backend
  uses: ./.github/workflows/security-scan.yml
  with:
    app_name: backend
    working_directory: apps/backend
    scan_docker: true
```

---

### Bước 6: Implement Admin Jobs

**Jobs:** `test-admin`, `build-admin`, `security-admin`

**TODO:** Tương tự như backend (không cần matrix)

---

### Bước 7: Test CI Pipeline

**Local test với act (optional):**
```bash
brew install act  # Install act
act push          # Simulate push event
```

**Push to GitHub:**
```bash
# Initialize git repo
git init
git add .
git commit -m "feat: implement full CI pipeline"

# Create GitHub repo
gh repo create monorepo-ci --public --source=. --push

# View workflow runs
gh run list
gh run watch
```

---

## ✅ Verification Checklist

Sau khi implement, verify:

- [ ] **Path filtering works:**
  - Sửa `apps/frontend/src/App.jsx` → chỉ frontend jobs chạy
  - Sửa `packages/shared/src/index.js` → TẤT CẢ apps chạy

- [ ] **Matrix strategy:**
  - Backend test chạy 3 jobs parallel (Node 18, 20, 22)
  - Coverage chỉ upload từ Node 20

- [ ] **Docker builds:**
  - Backend image push lên GHCR thành công
  - Admin image push lên GHCR thành công

- [ ] **Security scanning:**
  - npm audit chạy cho tất cả apps
  - Trivy scan Docker images (backend + admin)
  - Pipeline fail nếu có CRITICAL vulnerabilities

- [ ] **Artifacts:**
  - Frontend build artifact được upload
  - Coverage artifacts từ tất cả apps

- [ ] **Performance:**
  - Pipeline chạy < 5 phút (với cache)
  - Lần 2+ nhanh hơn nhờ cache

---

## 🐛 Common Issues & Solutions

### Issue 1: "workflow_call not found"

**Symptom:**
```
Error: Unable to resolve action `./workflows/security-scan.yml`
```

**Fix:**
```yaml
# Trong ci.yml, đảm bảo path đúng:
uses: ./.github/workflows/security-scan.yml  # ← Có .github prefix
```

---

### Issue 2: "Cache not working"

**Symptom:** npm ci mất 2 phút mỗi lần

**Fix:**
```yaml
- uses: actions/setup-node@v4
  with:
    cache: 'npm'
    cache-dependency-path: '**/package-lock.json'  # ← Monorepo pattern
```

---

### Issue 3: "Matrix jobs upload duplicate artifacts"

**Symptom:** 3 coverage artifacts với cùng tên

**Fix:**
```yaml
- uses: actions/upload-artifact@v4
  if: matrix.node == 20  # ← Chỉ upload từ 1 job
  with:
    name: backend-coverage
    path: coverage/
```

---

### Issue 4: "Docker build can't find files"

**Symptom:**
```
ERROR: failed to solve: failed to compute cache key
```

**Fix:**
```yaml
# Trong build-push-action:
context: apps/backend  # ← Đảm bảo context đúng folder
file: apps/backend/Dockerfile
```

---

## 📚 Reference

**Lesson Day 44:**
- **Hướng Dẫn Từng Bước** - Chi tiết về từng job
- **Đáp Án Bài 3** - Full implementation example
- **Troubleshooting** - Common errors & fixes

**GitHub Actions Docs:**
- [Reusable Workflows](https://docs.github.com/en/actions/using-workflows/reusing-workflows)
- [Matrix Strategy](https://docs.github.com/en/actions/using-jobs/using-a-matrix-for-your-jobs)
- [Path Filtering](https://github.com/dorny/paths-filter)

---

## 🎓 Learning Points

Sau khi hoàn thành bài tập, bạn sẽ biết:

✅ Cách setup monorepo với npm workspaces
✅ Smart CI với path filtering để tiết kiệm thời gian
✅ Matrix strategy để test cross-platform/cross-version
✅ Reusable workflows để DRY (Don't Repeat Yourself)
✅ Docker multi-stage builds trong monorepo
✅ Security scanning integration (npm audit + Trivy)
✅ Artifacts management cho build outputs và coverage
✅ Performance optimization với caching

**Time investment:** 2-3 giờ (worth it!)

Good luck! 🚀 Nếu stuck, reference lesson-day44.md "Đáp Án Bài 3".
