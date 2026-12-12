require('dotenv').config();
const pool = require('../config/db');

// Adds calculation_audit: an append-only record of changes to a school's OFFICIAL
// calculation method (previews are never logged). Non-destructive and idempotent.
// Rollback:  DROP TABLE calculation_audit;   (no other table references it)
async function migrate() {
  const [t] = await pool.query(
    'SELECT COUNT(*) AS n FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?',
    ['calculation_audit']
  );
  if (t[0].n > 0) { console.log('calculation_audit already exists.'); return; }
  await pool.query(`
    CREATE TABLE \`calculation_audit\` (
      \`id\` BIGINT NOT NULL AUTO_INCREMENT,
      \`school_id\` INT NOT NULL,
      \`admin_id\` INT DEFAULT NULL COMMENT 'admins.id that made the change',
      \`action\` VARCHAR(30) NOT NULL DEFAULT 'set_official',
      \`previous_type\` VARCHAR(20) DEFAULT NULL,
      \`new_type\` VARCHAR(20) NOT NULL,
      \`snapshot_id\` VARCHAR(32) DEFAULT NULL COMMENT 'fingerprint of score data at change time (no raw scores stored)',
      \`reason\` VARCHAR(255) DEFAULT NULL,
      \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (\`id\`),
      KEY \`idx_calc_audit_school\` (\`school_id\`, \`id\`),
      CONSTRAINT \`fk_calc_audit_school\` FOREIGN KEY (\`school_id\`) REFERENCES \`schools\` (\`id\`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);
  console.log('calculation_audit created.');
}

migrate().then(() => pool.end()).catch((e) => { console.error(e); pool.end(); process.exit(1); });
