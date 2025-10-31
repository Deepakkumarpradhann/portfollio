# Deploy to GitHub & Live Production Instructions

## ✅ Current Status
- ✅ Git repository initialized
- ✅ Initial commit completed (20 files, 5315+ lines)
- ✅ Production build ready (`dist` folder)
- ✅ All code committed

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** button in the top right
3. Select **"New repository"**
4. Name it: `portfolio` (or any name you prefer)
5. **DO NOT** initialize with README, .gitignore, or license (already done)
6. Click **"Create repository"**

## Step 2: Connect Your Local Repository

After creating the repository, GitHub will show you commands. Run these in your terminal:

```bash
# Add your GitHub repository as remote (replace YOUR_USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Important:** Replace `YOUR_USERNAME` with your actual GitHub username!

For example, if your username is `deepakkumarpradhan`, the command would be:
```bash
git remote add origin https://github.com/deepakkumarpradhan/portfolio.git
```

## Step 3: Deploy to Vercel (Easiest)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Vercel will auto-detect settings
5. Click **"Deploy"**
6. Your portfolio will be live in ~2 minutes!

## Step 4: Deploy to Netlify (Alternative)

1. Go to [netlify.com](https://netlify.com) and sign in with GitHub
2. Click **"Add new site"** → **"Import an existing project"**
3. Select your repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **"Deploy site"**

## Alternative: Manual Deploy Command

If you want to push from terminal, you'll need to run the git commands manually with your actual GitHub username.

---

**Your portfolio is ready to deploy!** 🚀

