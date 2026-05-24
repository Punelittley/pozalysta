const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://jkdxxmffhazrgndaguhp.supabase.co';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_SERVICE_ROLE_KEY) {
    console.error('SUPABASE_SERVICE_ROLE_KEY is missing. Set it in .env.');
    process.exit(1);
}
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function createAdmin() {
    const { data, error } = await supabase.auth.admin.createUser({
        email: 'admin131@gmail.com',
        password: 'nakcnaldkn12',
        email_confirm: true,
        user_metadata: {
            full_name: 'Администратор',
            phone: '+79990000000'
        }
    });

    if (error) {
        console.error('Ошибка создания:', error.message);
    } else {
        console.log('Админ аккаунт успешно создан:', data.user?.email);
    }
    process.exit(0);
}
createAdmin();
