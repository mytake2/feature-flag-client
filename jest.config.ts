import { pathsToModuleNameMapper, type JestConfigWithTsJest } from 'ts-jest';
import { readFileSync } from 'node:fs';

const config: JestConfigWithTsJest = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  moduleNameMapper: pathsToModuleNameMapper(JSON.parse(readFileSync('./tsconfig.json', 'utf8')).compilerOptions.paths, {
    prefix: '<rootDir>/',
  }),
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
};

export default config;
