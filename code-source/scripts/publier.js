// Construit le site et range le résultat à la racine du dépôt (dossier parent),
// là où GitHub Pages le sert. L'ancien dossier assets est vidé avant.
import { rmSync } from 'node:fs'
import { execSync } from 'node:child_process'

rmSync('../assets', { recursive: true, force: true })
execSync('npx vite build --outDir .. --emptyOutDir false', { stdio: 'inherit' })
