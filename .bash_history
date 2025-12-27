nano .env
git add .env
nano Dockerfile
git add Dockerfile
nano index.js
git add index.js
nano package.json
git add package.json
nano tsconfig.json
git add tsconfig.json
rm -f package-lock.json
npm install
git add package-lock.json
git rebase --continue
git push origin main
git status
git rm .Dockerfile.swp
git status
git rebase --continue && git push origin main
git log --oneline --graph --decorate -5
git status
nano .gitignore
git add .gitignore
git commit -m "Add .gitignore to exclude node_modules, dist, and .env"
git push origin main
npm install
curl http://localhost:8080/health
npm run build
npm run export
firebase deploy --only hosting
npm install express
npm install --save-dev @types/express
nano package.json
# Fix missing types
npm install --save-dev @types/express
# Build and export static site
npm run build
npm run export
# Deploy to Firebase Hosting
firebase deploy --only hosting
npm install jsonwebtoken
npm install --save-dev @types/jsonwebtoken
npm install jsonwebtoken
npm install --save-dev @types/jsonwebtoken
npm run build
firebase deploy --only hosting
npm install bcrypt
npm install --save-dev @types/bcrypt
npm install bcrypt jsonwebtoken
npm install --save-dev @types/bcrypt @types/jsonwebtoken
nano next.config.js
nano package.json
cd ~/arex-backend
nano next.config.js
npm run build
firebase deploy --only hosting
# install missing type packages
npm install --save-dev @types/bcrypt @types/jsonwebtoken @types/express
# build static site (creates out/ directory)
npm run build
# deploy to Firebase Hosting
firebase deploy --only hosting
pwd
ls
# Ensure you see package.json here
cp package.json package.json.bak
# Replace "build": "tsc" with "build": "next build"
sed -i 's/"build": *"tsc"/"build": "next build"/' package.json
# If your build already says next build, this command keeps it unchanged.
cat > next.config.js <<'EOF'
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export'
}

module.exports = nextConfig
EOF

npm install --save-dev @types/bcrypt @types/jsonwebtoken @types/express
npm run build
ls -la out
# You should see index.html and assets inside out/
mkdir pages
cat > pages/index.tsx <<'EOF'
export default function Home() {
  return (
    <div>
      <h1>AREX Backend Frontend</h1>
      <p>Deployment test page — Next.js static export is working!</p>
    </div>
  )
}
EOF

npm run build
ls -la out
firebase deploy --only hosting
cat > next.config.js <<'EOF'
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export'
}

module.exports = nextConfig
EOF

npm run build
ls -la out
cat > next.config.js <<'EOF'
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export'
}

module.exports = nextConfig
EOF

npm run build
ls -la out
cat > firebase.json <<'EOF'
{
  "hosting": {
    "public": "out",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ]
  }
}
EOF

firebase deploy --only hosting
ls -la out
cat firebase.json
https://arex-ltd-42154393-a701b.web.app
curl https://arex-ltd-42154393-a701b.web.app
npm run build && npm run export
firebase deploy --only hosting
pwd
cat firebase.json
cat > firebase.json << 'EOF'
{
  "hosting": {
    "public": "out",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      { "source": "**", "destination": "/index.html" }
    ],
    "headers": [
      {
        "source": "**/*.@(js|css)",
        "headers": [
          { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
        ]
      },
      {
        "source": "**/*.@(html|json)",
        "headers": [
          { "key": "Cache-Control", "value": "no-cache" }
        ]
      }
    ]
  }
}
EOF

cat firebase.json
ls -la out
firebase deploy --only hosting
curl -I https://arex-ltd-42154393-a701b.web.app
curl -I https://arex-ltd-42154393-a701b.web.app/login
curl -I https://arex-ltd-42154393-a701b.web.app/dashboard
npm run build && npm run export
firebase deploy --only hosting
firebase use arex-ltd-42154393-a701b
firebase hosting:sites:list
───────┘
juliusgawo6@cloudshell:~/arex-backend (arex-ltd-42154393-a701b)$ 
firebase hosting:domain:add arex.co.ke
firebase hosting:domains:add arex.co.ke
firebase hosting:sites:list
firebase hosting:channels:list
curl -I https://arex.co.ke
curl -I https://www.arex.co.ke
firebase hosting:domains:list
curl -I https://www.arex.co.ke
dig +short arex.co.ke A
dig +short www.arex.co.ke CNAME
firebase hosting:domains:list
curl -I https://arex.co.ke
curl -I https://www.arex.co.kev
npm run build
ls -la build/ || ls -la out/
next build && next export
next export -o out
node -v
ls -la
ls -la out/
cd ~/arex-backend
ls -la
ls -la out/
nano firebase.json
firebase deploy --only hosting
ls -la out/
nano firebase.json
rm -rf .next out
npm run build && npm run export
nano package.json
npm install
rm -rf .next out
npm run build && npm run export
cd pages
nano 404.js
nano 500.js
nano _error.js
[200~rm -rf .next out
npm run build && npm run export~
rm -rf .next out
npm cache clean --force
rm -rf node_modules
npm install
nano next.config.js
df -h
rm -rf .next out
rm -rf node_modules
npm cache clean --force
npm install
nano next.config.js
rm -f .next.config.js.swp
rm -rf .next out node_modules
npm cache clean --force
npm install
nano next.config.js
# Remove build artifacts and dependencies
rm -rf .next out node_modules
# Remove npm logs and cache directories
rm -rf ~/.npm/_logs
rm -rf ~/.npm/_cacache
rm -rf ~/.cache
df -h
du -sh ~/*
npm install
npm run build && npm run export
mv pages/next.config.js ./next.config.js
ls -la | grep next.config.js
rm -rf .next out
npm run build && npm run export
juliusgawo6@cloudshell:~/arex-backend/pages (arex-ltd-42154393-a701b)$ 
ls -la out/
cd ~/arex-backend
mv pages/next.config.js ./next.config.js
rm -rf .next out
npm run build && npm run export
nano next.config.js
rm -rf .next out
npm run build
ls -la out/
firebase deploy --only hosting
firebase hosting:sites:create arex-co-ke
npm run build
firebase deploy --only hosting
firebase use --add
firebase use prod
npm run build
firebase deploy --only hosting
dig www.arex.co.ke
dig TXT arex.co.ke
firebase deploy --only hosting
npm run build && npm run export
cd ~/arex-ltd-frontend   src
cd ~/arex-ltd-frontend
ls ~
nano package.json
npm run build
npm run export
ls out
nano next.config.js
nano package.json
npm run build
ls out
nano firebase.json
firebase deploy --only hosting
nano firebase.json
firebase hosting:clear
firebase deploy --only hosting
firebase target:apply hosting default arex-ltd-42154393-a701b
firebase deploy --only hosting
firebase hosting:sites:list
firebase deploy --only hosting
firebase deploy --only hosting --debug
firebase logout
firebase login
firebase use arex-ltd-42154393-a701b
firebase deploy --only hosting
firebase hosting:channel:list
firebase deploy --only hosting --debug
firebase target:apply hosting default arex-ltd-42154393-a701b
firebase deploy --only hosting
curl https://arex-ltd-42154393-a701b.web.app
nano pages/index.tsx
pages/index.js
npm run build
firebase deploy --only hosting
nano pages/index.tsx
npm run build
firebase deploy --only hosting
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
# Authenticate with Google Cloud
gcloud auth login --no-launch-browser
gcloud config set project arex-ltd-42154393-a701b
firebase login --no-localhost
npm run build   # or npm run export for Next.js
firebase use arex-ltd-42154393-a701b
firebase deploy --only hosting
npm install --save-dev @types/express
npm run build
npm install --save-dev @types/jsonwebtoken
npm run build
npm install --save-dev @types/bcrypt
npm run build
# Deploy the backend service to Cloud Run
gcloud run deploy arex-backend   --source .   --region us-central1   --allow-unauthenticated
# Replace YOUR_ACCOUNT with your Google account email
gcloud projects add-iam-policy-binding arex-ltd-42154393-a701b   --member="user:YOUR_ACCOUNT"   --role="roles/cloudbuild.editor"
gcloud projects add-iam-policy-binding arex-ltd-42154393-a701b   --member="user:YOUR_ACCOUNT"   --role="roles/run.admin"
gcloud projects add-iam-policy-binding arex-ltd-42154393-a701b   --member="user:YOUR_ACCOUNT"   --role="roles/iam.serviceAccountUser"
gcloud projects add-iam-policy-binding arex-ltd-42154393-a701b   --member="user:juliusgawo6@gmail.com"   --role="roles/cloudbuild.editor"
gcloud projects get-iam-policy arex-ltd-42154393-a701b
gcloud run deploy arex-backend   --source .   --region us-central1   --allow-unauthenticated
docker build -t gcr.io/arex-ltd-42154393-a701b/arex-backend .
# 1. Open Dockerfile for edit
nano Dockerfile
RUN apt-get update && apt-get install -y openssl
# Build Docker image
docker build -t gcr.io/arex-ltd-42154393-a701b/arex-backend .
# Authenticate Docker with GCP
gcloud auth configure-docker
# Push image to Artifact/Container Registry
docker push gcr.io/arex-ltd-42154393-a701b/arex-backend
# Clean up dangling images and containers
docker system prune -af
# Clean up unused volumes
docker volume prune -f
# Check free space
df -h
docker build -t gcr.io/arex-ltd-42154393-a701b/arex-backend:latest .
nano Dockerfile
# Clean up space
docker system prune -af
# Build with explicit tag
docker build -t gcr.io/arex-ltd-42154393-a701b/arex-backend:latest .
# Push image
docker push gcr.io/arex-ltd-42154393-a701b/arex-backend:latest
# Deploy to Cloud Run
gcloud run deploy arex-backend   --image gcr.io/arex-ltd-42154393-a701b/arex-backend:latest   --region us-central1   --allow-unauthenticated
nano Dockerfile
docker system prune -af
docker build -t gcr.io/arex-ltd-42154393-a701b/arex-backend:latest .
docker push gcr.io/arex-ltd-42154393-a701b/arex-backend:latest
gcloud run deploy arex-backend   --image gcr.io/arex-ltd-42154393-a701b/arex-backend:latest   --region us-central1   --allow-unauthenticated
npm install
npm run build
npm run export
cd /path/to/arex-frontend
ls
nano firebase.json
firebase deploy --only hosting
nano firebase.json
firebase deploy --only hosting
nano firebase.json
firebase deploy --only hosting
gcloud config set project arex-ltd-42154393-a701b
firebase use arex-ltd-42154393-a701b
nano pages/index.js
cp handshake.jpg public/
cp marketplace.jpg public/
mv ~/handshake.jpg public/
mv ~/marketplace.jpg public/
ls public/
mv ~/marketplace.jpg public/
ls public/
ls ~
mv ~/marketplace.jpg public/
mv ~/thirdimage.jpg public/
mv ~/SME.jpg public/
mv ~/SME_(1).jpg public/
mv ~/Supplier.jpg public/
mv ~/Supplier_(1).jpg public/
ls public/
mv "~/SME_(1).jpg" public/
mv "~/Supplier_(1).jpg" public/
mv ~/SME_\(\1\).jpg public/
mv ~/Supplier_\(\1\).jpg public/
ls public/
nano pages/index.js
npm run build
firebase deploy --only hosting
gcloud config set project arex-ltd-42154393-a701b
export PROJECT_ID=arex-ltd-42154393-a701b
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
gcloud projects add-iam-policy-binding $PROJECT_ID   --member="serviceAccount:$PROJECT_ID@appspot.gserviceaccount.com"   --role="roles/storage.objectViewer"
gcloud iam service-accounts list --project arex-ltd-42154393-a701b
gcloud projects add-iam-policy-binding arex-ltd-42154393-a701b   --member="serviceAccount:792738663598-compute@developer.gserviceaccount.com"   --role="roles/storage.objectViewer"   --condition=None
gcloud projects get-iam-policy arex-ltd-42154393-a701b   --format="table(bindings.role, bindings.members, bindings.condition)"
792738663598-compute@developer.gserviceaccount.com
gcloud projects add-iam-policy-binding arex-ltd-42154393-a701b   --member="serviceAccount:792738663598-compute@developer.gserviceaccount.com"   --role="roles/storage.objectViewer"   --condition=Nonev
gcloud projects get-iam-policy arex-ltd-42154393-a701b   --format="table(bindings.role, bindings.members, bindings.condition)"
gcloud projects get-iam-policy arex-ltd-42154393-a701b   --format=json | jq '.bindings[] | {role, members}'
gcloud projects remove-iam-policy-binding arex-ltd-42154393-a701b   --member="user:juliusgawo6@gmail.com"   --role="roles/workstations.admin"   --condition=title="developer-connect-connection-setup"   --condition=expression="request.time < timestamp(\"2025-12-12T12:08:02.095Z\")"
gcloud projects remove-iam-policy-binding arex-ltd-42154393-a701b   --member="user:juliusgawo6@gmail.com"   --role="roles/workstations.admin"   --condition=expression="request.time < timestamp(\"2025-12-12T12:08:02.095Z\")",title="developer-connect-connection-setup"
gcloud projects get-iam-policy arex-ltd-42154393-a701b --format=json | jq '.bindings[] | select(.condition != null)'
gcloud projects remove-iam-policy-binding arex-ltd-42154393-a701b   --member="serviceAccount:github-deploy@arex-ltd-42154393-a701b.iam.gserviceaccount.com"   --role="roles/run.admin"   --condition=expression="request.time < timestamp(\"2025-12-12T12:08:02.095Z\")",title="developer-connect-connection-setup"
gcloud projects get-iam-policy arex-ltd-42154393-a701b > policy.yaml
gcloud projects get-iam-policy arex-ltd-42154393-a701b --format=json > iam-backup.json
jq '
  .bindings |= map(select(.condition == null or .condition.title != "developer-connect-connection-setup"))
' iam-backup.json > iam-cleaned.json
gcloud projects set-iam-policy arex-ltd-42154393-a701b iam-cleaned.json
gcloud projects get-iam-policy arex-ltd-42154393-a701b --format=json | jq '.bindings[] | select(.condition != null)'
gcloud projects remove-iam-policy-binding arex-ltd-42154393-a701b   --member="user:juliusgawo6@gmail.com"   --role="roles/workstations.admin"
gcloud projects get-iam-policy arex-ltd-42154393-a701b --format=json > iam-backup.json
jq '.bindings |= map(select(.condition == null))' iam-backup.json > iam-cleaned.json
gcloud projects set-iam-policy arex-ltd-42154393-a701b iam-cleaned.json
gcloud projects get-iam-policy arex-ltd-42154393-a701b --format=json | jq '.bindings'
gcloud projects remove-iam-policy-binding arex-ltd-42154393-a701b   --member="user:juliusgawo6@gmail.com"   --role="roles/workstations.networkAdmin"
gcloud projects remove-iam-policy-binding arex-ltd-42154393-a701b   --member="user:juliusgawo6@gmail.com"   --role="roles/workstations.operationViewer"
gcloud projects remove-iam-policy-binding arex-ltd-42154393-a701b   --member="user:juliusgawo6@gmail.com"   --role="roles/workstations.workstationCreator"
gcloud projects remove-iam-policy-binding arex-ltd-42154393-a701b   --member="user:juliusgawo6@gmail.com"   --role="roles/workstations.workstationLimitExemptedCreator"
gcloud run services list --region europe-west1
gcloud run services describe ssrarexltd42154393a701b   --region europe-west1   --format="value(status.url)"
gcloud config set project arex-ltd-42154393
gcloud config set run/region europe-west1
curl -sL https://firebase.tools | bash
nano Dockerfile
gcloud builds submit --tag gcr.io/arex-ltd-42154393/frontend
gcloud projects list
gcloud config set project arex-ltd-42154393-a701b
nano firebase.json
gcloud builds submit --tag gcr.io/ arex-ltd-42154393-a701b /frontend
firebase deploy --only hosting
gcloud builds submit --tag gcr.io/ arex-ltd-42154393-a701b /frontend
gcloud builds submit --tag gcr.io/arex-ltd-42154393-a701b/frontend
gcloud run deploy ssrarexltd42154393a701b   --image gcr.io/arex-ltd-42154393-a701b/frontend   --region europe-west1   --platform managed   --allow-unauthenticated
cat package.json | sed -n '1,120p'
nano Dockerfile
gcloud builds submit --tag gcr.io/arex-ltd-42154393-a701b/frontend
gcloud auth login
gcloud auth list
gcloud config set project arex-ltd-42154393-a701b
gcloud projects add-iam-policy-binding arex-ltd-42154393-a701b   --member="user:juliusgawo6@gmail.com"   --role="roles/editor"
gcloud builds submit --tag gcr.io/arex-ltd-42154393-a701b/frontend
nano Docker
nano next.config.js
gcloud builds submit --tag gcr.io/arex-ltd-42154393-a701b/frontend
gcloud run deploy ssrarexltd42154393a701b   --image gcr.io/arex-ltd-42154393-a701b/frontend   --region europe-west1   --platform managed   --allow-unauthenticated
nano next.config.js
nano Docker
gcloud builds submit --tag gcr.io/arex-ltd-42154393-a701b/frontend
gcloud run deploy ssrarexltd42154393a701b   --image gcr.io/arex-ltd-42154393-a701b/frontend   --region europe-west1   --platform managed   --allow-unauthenticated
ls -la
nano next.config.js
nano Dockerfile
nano Docker
gcloud builds submit --tag gcr.io/arex-ltd-42154393-a701b/frontend
gcloud run deploy ssrarexltd42154393a701b   --image gcr.io/arex-ltd-42154393-a701b/frontend   --region europe-west1   --platform managed   --allow-unauthenticated
nano Dockerfile
gcloud builds submit --tag gcr.io/arex-ltd-42154393-a701b/frontend
gcloud run deploy ssrarexltd42154393a701b   --image gcr.io/arex-ltd-42154393-a701b/frontend   --region europe-west1   --platform managed   --allow-unauthenticated
npm run build
npm run export
firebase deploy --only hosting
nano firebase.json
firebase deploy --only hosting
dig arex.co.ke
dig @8.8.8.8 arex.co.ke
dig arex.co.ke A
dig arex.co.ke TXT
dig arex.co.ke NS
arex.co.ke A
dig arex.co.ke A
dig arex.co.ke A @1.1.1.1
dig arex.co.ke TXT @1.1.1.1
firebase deploy --only hosting
dig arex.co.ke A @1.1.1.1
dig arex.co.ke A
firebase login  # if not already logged in
firebase use arex-ltd-42154393-a701b  # select your project if needed
firebase deploy --only hosting
firebase login  # If not logged in
firebase use arex-ltd-42154393-a701b  # Select your project
firebase deploy --only hosting
pip install -r requirements.txt
npm install
streamlit run app.py
git clone https://github.com/Juganu953/rex/my-ai-studio-app.git
git clone https://github.com/Juganu953/rex.git
git clone https://github.com/Juganu953/arex.git
# If you want it in a fresh directory
mkdir arex-project
cd arex-project
git clone https://github.com/Juganu953/arex.git
cd arex
# Or overwrite if you're sure (deletes any existing 'arex' folder)
rm -rf arex
git clone https://github.com/Juganu953/arex.git
cd arex
git init
git add .
git commit -m "Initial commit: AI Studio prototype"
# Create a new repo on GitHub.com first (empty, no README)
git remote add origin https://github.com/Juganu953/rex.git
git branch -M main
git push -u origin main
# 1. Go back to your home directory (if not already there)
cd ~
# 2. Identify the exact folder name of your uploaded AI Studio prototype
#    (You said you uploaded a folder — what is it called?)
#    Common names: my-app, ai-studio-app, gemini-app, etc.
#    Let's assume it's called "my-ai-app" — replace with the real name!
ls -la
# Example: if you see a folder named "my-ai-studio-app" or "Arex mzima" or something similar
# Replace MY_APP_FOLDER with the actual folder name below
# 3. Move into ONLY that project folder
cd MY_APP_FOLDER   # <-- CHANGE THIS to your actual folder name!
# Example:
# cd my-ai-studio-app
# or cd Arex\ mzima
# or cd rex   (but probably not, since rex is empty/broken)
# 4. Remove any broken or nested .git folders that cause problems
#    (especially if you see rex/ or arex/ inside with issues)
find . -name ".git" -type d
# This lists all hidden .git folders
# If you see something like ./rex/.git or ./arex/frontend/.git, delete it:
rm -rf rex/.git          # only if rex is not your main project
rm -rf arex/frontend/.git   # if that exists and is broken
# Be VERY careful — only delete .git in subfolders you don't want as separate repos
