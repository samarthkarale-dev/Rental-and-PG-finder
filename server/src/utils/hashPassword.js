const bcrypt = require('bcrypt');

async function main() {
  const plainPassword = process.argv[2];

  if (!plainPassword) {
    console.error('Usage: npm run hash-password -- <password>');
    process.exit(1);
  }

  const hash = await bcrypt.hash(plainPassword, 10);
  console.log(hash);
}

main().catch((err) => {
  console.error('Failed to hash password:', err.message);
  process.exit(1);
});
