/**
 * ============================================
 * Seed File — Sample Medicines & Substitutes
 * ============================================
 * Populates the database with 10 branded medicines,
 * their generic substitutes, and links them with
 * pre-calculated savings percentages.
 *
 * Usage: npm run seed
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

// ---- Sample Data: 10 Branded Medicines ----
const brandedMedicines = [
  { name: 'Crocin 500mg',            brand: 'GSK',                  generic_name: 'Paracetamol',       price: 35.00,   category: 'Pain Relief',   stock: 500 },
  { name: 'Allegra 120mg',           brand: 'Sanofi',               generic_name: 'Fexofenadine',      price: 180.00,  category: 'Allergy',       stock: 300 },
  { name: 'Glycomet 500mg',          brand: 'USV',                  generic_name: 'Metformin',         price: 120.00,  category: 'Diabetes',      stock: 450 },
  { name: 'Atorva 10mg',             brand: 'Zydus',                generic_name: 'Atorvastatin',      price: 200.00,  category: 'Cholesterol',   stock: 350 },
  { name: 'Azithral 500mg',          brand: 'Alembic',              generic_name: 'Azithromycin',      price: 95.00,   category: 'Antibiotic',    stock: 600 },
  { name: 'Pan 40mg',                brand: 'Alkem',                generic_name: 'Pantoprazole',      price: 110.00,  category: 'Gastric',       stock: 400 },
  { name: 'Telma 40mg',              brand: 'Glenmark',             generic_name: 'Telmisartan',       price: 155.00,  category: 'Blood Pressure',stock: 280 },
  { name: 'Shelcal 500mg',           brand: 'Elder Pharma',         generic_name: 'Calcium Carbonate', price: 140.00,  category: 'Supplement',    stock: 700 },
  { name: 'Ecosprin 75mg',           brand: 'USV',                  generic_name: 'Aspirin',           price: 35.00,   category: 'Blood Thinner', stock: 550 },
  { name: 'Thyronorm 50mcg',         brand: 'Abbott',               generic_name: 'Levothyroxine',     price: 130.00,  category: 'Thyroid',       stock: 320 },
];

// ---- Generic Substitutes (index matches branded medicine above) ----
const genericSubstitutes = [
  { name: 'Paracetamol 500mg',          brand: 'Generic',   generic_name: 'Paracetamol',       price: 5.00,    category: 'Pain Relief',    stock: 1000 },
  { name: 'Fexofenadine 120mg',         brand: 'Generic',   generic_name: 'Fexofenadine',      price: 40.00,   category: 'Allergy',        stock: 800  },
  { name: 'Metformin 500mg (Generic)',   brand: 'Generic',   generic_name: 'Metformin',         price: 25.00,   category: 'Diabetes',       stock: 900  },
  { name: 'Atorvastatin 10mg (Generic)', brand: 'Generic',   generic_name: 'Atorvastatin',      price: 35.00,   category: 'Cholesterol',    stock: 750  },
  { name: 'Azithromycin 500mg',          brand: 'Generic',   generic_name: 'Azithromycin',      price: 20.00,   category: 'Antibiotic',     stock: 850  },
  { name: 'Pantoprazole 40mg',           brand: 'Generic',   generic_name: 'Pantoprazole',      price: 18.00,   category: 'Gastric',        stock: 950  },
  { name: 'Telmisartan 40mg',            brand: 'Generic',   generic_name: 'Telmisartan',       price: 30.00,   category: 'Blood Pressure', stock: 600  },
  { name: 'Calcium Carbonate 500mg',     brand: 'Generic',   generic_name: 'Calcium Carbonate', price: 28.00,   category: 'Supplement',     stock: 1100 },
  { name: 'Aspirin 75mg',                brand: 'Generic',   generic_name: 'Aspirin',           price: 7.00,    category: 'Blood Thinner',  stock: 900  },
  { name: 'Levothyroxine 50mcg',         brand: 'Generic',   generic_name: 'Levothyroxine',     price: 22.00,   category: 'Thyroid',        stock: 700  },
];

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'medisave_db',
  });

  try {
    console.log('🌱 Seeding database...\n');

    // ---- 1. Insert branded medicines ----
    console.log('💊 Inserting branded medicines...');
    const brandedIds = [];

    for (const med of brandedMedicines) {
      const [result] = await connection.execute(
        `INSERT INTO medicines (name, brand, generic_name, price, category, stock)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [med.name, med.brand, med.generic_name, med.price, med.category, med.stock]
      );
      brandedIds.push(result.insertId);
      console.log(`   ✅ ${med.name} (₹${med.price}) → ID: ${result.insertId}`);
    }

    // ---- 2. Insert generic substitutes ----
    console.log('\n💚 Inserting generic substitutes...');
    const genericIds = [];

    for (const med of genericSubstitutes) {
      const [result] = await connection.execute(
        `INSERT INTO medicines (name, brand, generic_name, price, category, stock)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [med.name, med.brand, med.generic_name, med.price, med.category, med.stock]
      );
      genericIds.push(result.insertId);
      console.log(`   ✅ ${med.name} (₹${med.price}) → ID: ${result.insertId}`);
    }

    // ---- 3. Link branded → generic with savings % ----
    console.log('\n🔗 Creating substitute links...');

    for (let i = 0; i < brandedIds.length; i++) {
      const brandedPrice = brandedMedicines[i].price;
      const genericPrice = genericSubstitutes[i].price;
      const savingsPercent = (((brandedPrice - genericPrice) / brandedPrice) * 100).toFixed(2);

      await connection.execute(
        `INSERT INTO substitutes (medicine_id, substitute_id, savings_percent)
         VALUES (?, ?, ?)`,
        [brandedIds[i], genericIds[i], savingsPercent]
      );
      console.log(
        `   🔗 ${brandedMedicines[i].name} → ${genericSubstitutes[i].name} (Save ${savingsPercent}%)`
      );
    }

    console.log('\n✅ Database seeded successfully!');
    console.log(`   📦 ${brandedIds.length} branded medicines`);
    console.log(`   💚 ${genericIds.length} generic substitutes`);
    console.log(`   🔗 ${brandedIds.length} substitute links\n`);
  } catch (error) {
    console.error('❌ Seed error:', error.message);

    if (error.code === 'ER_DUP_ENTRY') {
      console.log('\n⚠️  Duplicate entries detected. Database may already be seeded.');
      console.log('   Run the schema again first to reset: npm run schema\n');
    }

    process.exit(1);
  } finally {
    await connection.end();
    process.exit(0);
  }
}

seed();
