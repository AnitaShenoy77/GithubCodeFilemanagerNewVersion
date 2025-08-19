export function categorizeFile(path){
  const p = path.toLowerCase();
  const ext = p.split('.').pop();
  const isApiPath = p.includes('/api/') || p.includes('/routes/');
  const isModelsPath = p.includes('/models/');
  const isServerPath = p.includes('/server/');
  const isPublicAsset = p.startsWith('public/') || p.includes('/assets/');
  const UI_EXT = ['html','css'];
  const FE_EXT = ['js','jsx','ts','tsx'];
  const BE_EXT = ['py','java','rb','go'];
  const API_EXT = ['yaml','yml'];
  const DB_EXT = ['sql','prisma'];
  const CONFIG_FILES = ['package.json','requirements.txt','.env','dockerfile','docker-compose.yml','docker-compose.yaml'];

  if (UI_EXT.includes(ext) || isPublicAsset) return 'ui';
  if (FE_EXT.includes(ext)) return 'frontend';
  if (BE_EXT.includes(ext) || isServerPath) return 'backend';
  if (isApiPath || API_EXT.includes(ext)) return 'api';
  if (DB_EXT.includes(ext) || isModelsPath) return 'database';
  if (CONFIG_FILES.includes(p.split('/').pop())) return 'config';
  const ASSET_EXT = ['png','jpg','jpeg','gif','svg','md','pdf','doc','docx'];
  if (ASSET_EXT.includes(ext)) return 'assets';
  return 'other';
}

export function shortSummary(path){
  const p = path.toLowerCase();
  if (p.endsWith('.html')) return 'UI page markup.';
  if (p.endsWith('.css')) return 'Stylesheet for UI.';
  if (p.endsWith('.js') || p.endsWith('.jsx') || p.endsWith('.ts') || p.endsWith('.tsx')){
    if (p.includes('/api/') || p.includes('/routes/')) return 'Frontend API route or client logic.';
    return 'Frontend logic / component.';
  }
  if (p.endsWith('.py')){
    if (p.includes('/api/') || p.includes('/server/')) return 'Backend API in Python.';
    return 'Python backend module.';
  }
  if (p.endsWith('.yaml') || p.endsWith('.yml')){
    if (p.includes('openapi') || p.includes('swagger')) return 'OpenAPI spec.';
    return 'YAML config or service definition.';
  }
  if (p.endsWith('.sql')) return 'Database SQL script.';
  if (p.endsWith('.prisma')) return 'Prisma schema/model definition.';
  if (p.endsWith('package.json')) return 'Project dependencies & scripts.';
  if (p.endsWith('requirements.txt')) return 'Python dependencies.';
  if (p.endsWith('.env')) return 'Environment variables (secrets).';
  return 'Project file.';
}