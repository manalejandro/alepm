const PackageManager = require('./core/package-manager');
const CacheManager = require('./cache/cache-manager');
const SecurityManager = require('./security/security-manager');
const BinaryStorage = require('./storage/binary-storage');
const LockManager = require('./core/lock-manager');
const Registry = require('./core/registry');
const DependencyResolver = require('./core/dependency-resolver');
const ConfigManager = require('./utils/config-manager');
const Logger = require('./utils/logger');

module.exports = {
  PackageManager,
  CacheManager,
  SecurityManager,
  BinaryStorage,
  LockManager,
  Registry,
  DependencyResolver,
  ConfigManager,
  Logger
};
