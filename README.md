# OneWay Cab

## MySQL setup

1. Copy `.env.example` to `.env.local` and set your MySQL credentials.
2. Run `database/schema.sql` in MySQL/phpMyAdmin.
3. Generate a bcrypt password hash:

```bash
node -e "console.log(require('bcryptjs').hashSync('your-password', 12))"
```

4. Insert the admin user using the generated hash:

```sql
INSERT INTO admin_users (email, password_hash) VALUES ('admin@onewaycab.in', 'PASTE_HASH_HERE');
```

5. Start the app with `npm.cmd run dev`.
