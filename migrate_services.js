const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

require('dotenv').config();
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://jkdxxmffhazrgndaguhp.supabase.co';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_SERVICE_ROLE_KEY) {
    console.error('SUPABASE_SERVICE_ROLE_KEY missing in .env');
    process.exit(1);
}
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const DATA_FILE = path.join(__dirname, 'data', 'services.json');

async function migrate() {
    console.log('--- Начало миграции услуг в Supabase ---');

    if (!fs.existsSync(DATA_FILE)) {
        console.error('Ошибка: Файл data/services.json не найден.');
        return;
    }

    const rawData = fs.readFileSync(DATA_FILE, 'utf8');
    const services = JSON.parse(rawData);

    console.log(`Найдено услуг для миграции: ${services.length}`);

    for (const svc of services) {
        console.log(`Загрузка: ${svc.title}...`);
        
        const toInsert = {
            id: svc.id,
            title: svc.title,
            category: svc.category,
            price: svc.price,
            duration: svc.duration,
            description: svc.description,
            image: svc.image,
            indications: svc.indications || [],
            contraindications: svc.contraindications || []
        };

        const { error } = await supabase
            .from('services')
            .upsert(toInsert);

        if (error) {
            console.error(`Ошибка при загрузке "${svc.title}":`, error.message);
        } else {
            console.log(`Успешно: ${svc.title}`);
        }
    }

    console.log('--- Миграция завершена ---');
}

migrate();
