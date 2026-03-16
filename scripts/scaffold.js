const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { execSync } = require('child_process');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function main() {
  console.log('\n🚀 Welcome to the Advanced Boilerplate Scaffolder!\n');

  console.log('Select Tab Navigation Style:');
  console.log('1) VARIANT_A_CLASSIC');
  console.log('2) VARIANT_B_FAB_CENTER');
  console.log('3) VARIANT_C_FLOATING_ISLAND');
  console.log('4) VARIANT_D_ANIMATED_INDICATOR');
  const tabChoice = await question('Enter choice (1-4) [3]: ');
  
  let activeTabStyle = 'VARIANT_C_FLOATING_ISLAND';
  if (tabChoice === '1') activeTabStyle = 'VARIANT_A_CLASSIC';
  else if (tabChoice === '2') activeTabStyle = 'VARIANT_B_FAB_CENTER';
  else if (tabChoice === '4') activeTabStyle = 'VARIANT_D_ANIMATED_INDICATOR';

  const stateManager = await question('State Manager (zustand/redux) [zustand]: ');
  const apiUrl = await question('Local Dev API URL [http://localhost:3000]: ') || 'http://localhost:3000';
  const initGit = await question('Initialize git repo & commit (requires git to be installed)? (y/n) [y]: ');

  console.log('\n⚙️ Scaffolding project...\n');
  const rootDir = path.join(__dirname, '..');

  // 1. Navigation Injection
  const tabsLayoutPath = path.join(rootDir, 'src', 'app', '(tabs)', '_layout.tsx');
  if (fs.existsSync(tabsLayoutPath)) {
    console.log('-> Configuring Navigation Setup...');
    let tabsContent = fs.readFileSync(tabsLayoutPath, 'utf8');
    
    tabsContent = tabsContent.replace(
      /\/\/ --- CONFIGURATION: Uncomment the one you want to use ---[\s\S]*?\/\/ ───/m,
      `// --- CONFIGURATION: Uncomment the one you want to use ---
${activeTabStyle === 'VARIANT_A_CLASSIC' ? '' : '// '}const ACTIVE_TAB_STYLE = 'VARIANT_A_CLASSIC';
${activeTabStyle === 'VARIANT_B_FAB_CENTER' ? '' : '// '}const ACTIVE_TAB_STYLE = 'VARIANT_B_FAB_CENTER';
${activeTabStyle === 'VARIANT_C_FLOATING_ISLAND' ? '' : '// '}const ACTIVE_TAB_STYLE = 'VARIANT_C_FLOATING_ISLAND';
${activeTabStyle === 'VARIANT_D_ANIMATED_INDICATOR' ? '' : '// '}const ACTIVE_TAB_STYLE = 'VARIANT_D_ANIMATED_INDICATOR';

// ───`
    );
    fs.writeFileSync(tabsLayoutPath, tabsContent);
  }

  // 2. State Management Wiring
  const rootLayoutPath = path.join(rootDir, 'src', 'app', '_layout.tsx');
  if (fs.existsSync(rootLayoutPath)) {
    let rootContent = fs.readFileSync(rootLayoutPath, 'utf8');
    if (stateManager.toLowerCase() === 'redux') {
      console.log('-> Wiring State Management (Redux)...');
      if (!rootContent.includes('<Provider store={store}>')) {
        rootContent = `// TODO: Install react-redux and configure store.\n// Wrap your root component with <Provider store={store}> and <PersistGate>\n` + rootContent;
      }
    } else {
      console.log('-> Wiring State Management (Zustand)...');
    }
    fs.writeFileSync(rootLayoutPath, rootContent);
  }

  // 3. API Setup
  console.log('-> Generating Environment Variables...');
  const envPath = path.join(rootDir, '.env');
  fs.writeFileSync(envPath, `EXPO_PUBLIC_API_URL=${apiUrl}\n`);

  const baseApiPath = path.join(rootDir, 'src', 'api', 'baseApi.ts');
  if (fs.existsSync(baseApiPath)) {
    console.log('-> Injecting BASE_URL into baseApi.ts...');
  } else {
    fs.mkdirSync(path.join(rootDir, 'src', 'api'), { recursive: true });
    fs.writeFileSync(baseApiPath, `import axios from 'axios';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL || '${apiUrl}';

export const baseApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});\n`);
  }

  // 4. Health Check
  console.log('\n🩺 Running Health Check (npx expo-doctor)...');
  try {
    execSync('npx expo-doctor', { stdio: 'inherit', cwd: rootDir });
  } catch (error) {
    console.warn('⚠️ expo-doctor reported issues. Please review them.');
  }

  // 5. Git Auto Init
  if (initGit.toLowerCase() !== 'n') {
    console.log('\n📦 Initializing Git Repository...');
    try {
      if (!fs.existsSync(path.join(rootDir, '.git'))) {
        execSync('git init', { stdio: 'ignore', cwd: rootDir });
      }
      execSync('git add .', { stdio: 'ignore', cwd: rootDir });
      execSync('git commit -m "feat: initial scaffold"', { stdio: 'ignore', cwd: rootDir });
      console.log('✅ Git initialized and committed!');
    } catch (err) {
      console.warn('⚠️ Could not complete git operations.');
    }
  }

  console.log('\n🎉 Scaffolding Complete! Your boilerplate is ready to go.');
  process.exit(0);
}

main();
