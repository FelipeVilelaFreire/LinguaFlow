const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '..');

const config = getDefaultConfig(projectRoot);
const sharedCoreRoot = path.resolve(workspaceRoot, 'packages/shared-core');

// Watch all files in the monorepo workspace (including packages/shared-core)
config.watchFolders = [workspaceRoot];

// Keep React single-instanced from the Expo app. If Metro walks up from
// packages/shared-core, it can pick packages/shared-core/node_modules/react and
// break hooks at runtime.
config.resolver.disableHierarchicalLookup = true;
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
];

config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  '@linguaflow/shared-core': path.resolve(sharedCoreRoot, 'src/index.ts'),
  '@linguaflow/shared-core/hooks/adventure': path.resolve(sharedCoreRoot, 'src/hooks/adventure/index.ts'),
  '@linguaflow/shared-core/hooks/study': path.resolve(sharedCoreRoot, 'src/hooks/study/index.ts'),
  react: path.resolve(projectRoot, 'node_modules/react'),
  'react-native': path.resolve(projectRoot, 'node_modules/react-native'),
};

module.exports = config;
