import { closeDb, createPool, execute, logActivity, nowIso, parseJson, query, queryOne } from './client.js'
import { seedDatabase } from './seed.js'

export {
  closeDb,
  execute,
  logActivity,
  nowIso,
  parseJson,
  query,
  queryOne,
}

export async function initDb() {
  await createPool()
  await createSchema()
  await seedDatabase()
}

async function createSchema() {
  const statements = [
    `CREATE TABLE IF NOT EXISTS admins (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(120) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      created_at VARCHAR(40) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS bookings (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      code VARCHAR(64) NOT NULL UNIQUE,
      service_id VARCHAR(120) NOT NULL,
      service_title VARCHAR(255) NOT NULL,
      name VARCHAR(180) NOT NULL,
      email VARCHAR(180) NOT NULL,
      phone VARCHAR(80) NOT NULL,
      preferred_date VARCHAR(40) NOT NULL,
      guests INT NOT NULL,
      notes TEXT,
      price_from DECIMAL(12,2) NULL,
      currency VARCHAR(8) NOT NULL DEFAULT 'USD',
      status VARCHAR(32) NOT NULL DEFAULT 'new',
      staff_notes TEXT,
      created_at VARCHAR(40) NOT NULL,
      updated_at VARCHAR(40) NOT NULL,
      INDEX idx_bookings_status (status),
      INDEX idx_bookings_created (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS enquiries (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(180) NOT NULL,
      email VARCHAR(180) NOT NULL,
      interest VARCHAR(180) NOT NULL,
      message TEXT NOT NULL,
      woven_path TEXT,
      status VARCHAR(32) NOT NULL DEFAULT 'new',
      staff_notes TEXT,
      created_at VARCHAR(40) NOT NULL,
      updated_at VARCHAR(40) NOT NULL,
      INDEX idx_enquiries_status (status)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS services (
      id VARCHAR(120) NOT NULL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(80) NOT NULL,
      summary TEXT NOT NULL,
      detail TEXT NOT NULL,
      duration VARCHAR(80) NOT NULL,
      group_size VARCHAR(80) NOT NULL,
      price_from DECIMAL(12,2) NOT NULL,
      currency VARCHAR(8) NOT NULL DEFAULT 'USD',
      includes_json JSON NOT NULL,
      image TEXT NOT NULL,
      related_json JSON NOT NULL,
      published TINYINT(1) NOT NULL DEFAULT 1,
      updated_at VARCHAR(40) NOT NULL,
      INDEX idx_services_category (category),
      INDEX idx_services_published (published)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS articles (
      id VARCHAR(120) NOT NULL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      excerpt TEXT NOT NULL,
      category VARCHAR(80) NOT NULL,
      read_minutes INT NOT NULL,
      \`date\` VARCHAR(40) NOT NULL,
      image TEXT NOT NULL,
      body_json JSON NOT NULL,
      published TINYINT(1) NOT NULL DEFAULT 1,
      updated_at VARCHAR(40) NOT NULL,
      INDEX idx_articles_category (category),
      INDEX idx_articles_date (\`date\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS site_settings (
      \`key\` VARCHAR(120) NOT NULL PRIMARY KEY,
      value_json JSON NOT NULL,
      updated_at VARCHAR(40) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS adventures (
      id VARCHAR(120) NOT NULL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      summary TEXT NOT NULL,
      detail TEXT NOT NULL,
      image TEXT NOT NULL,
      accent VARCHAR(80) NOT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      published TINYINT(1) NOT NULL DEFAULT 1
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS destinations (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(180) NOT NULL,
      place VARCHAR(180) NOT NULL,
      note TEXT NOT NULL,
      image TEXT NOT NULL,
      sort_order INT NOT NULL DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS conservation_points (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(180) NOT NULL,
      \`text\` TEXT NOT NULL,
      sort_order INT NOT NULL DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS dawn_regions (
      id VARCHAR(80) NOT NULL PRIMARY KEY,
      name VARCHAR(180) NOT NULL,
      country VARCHAR(180) NOT NULL,
      peak_json JSON NOT NULL,
      chorus_start VARCHAR(16) NOT NULL,
      chorus_end VARCHAR(16) NOT NULL,
      highlight TEXT NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS species_signals (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(180) NOT NULL,
      \`call\` VARCHAR(180) NOT NULL,
      habitat VARCHAR(180) NOT NULL,
      season VARCHAR(120) NOT NULL,
      rarity VARCHAR(80) NOT NULL,
      sort_order INT NOT NULL DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS habitat_metrics (
      id VARCHAR(80) NOT NULL PRIMARY KEY,
      label VARCHAR(180) NOT NULL,
      value DECIMAL(14,2) NOT NULL,
      unit VARCHAR(40) NOT NULL,
      updated_at VARCHAR(40) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS path_modules (
      id VARCHAR(80) NOT NULL PRIMARY KEY,
      label VARCHAR(180) NOT NULL,
      days INT NOT NULL,
      eco INT NOT NULL,
      \`type\` VARCHAR(80) NOT NULL,
      published TINYINT(1) NOT NULL DEFAULT 1,
      sort_order INT NOT NULL DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS activity_log (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      kind VARCHAR(80) NOT NULL,
      message TEXT NOT NULL,
      meta_json JSON NULL,
      created_at VARCHAR(40) NOT NULL,
      INDEX idx_activity_created (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS system_flags (
      \`key\` VARCHAR(120) NOT NULL PRIMARY KEY,
      enabled TINYINT(1) NOT NULL DEFAULT 1,
      updated_at VARCHAR(40) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  ]

  for (const sql of statements) {
    await execute(sql)
  }
}
