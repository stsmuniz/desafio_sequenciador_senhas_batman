export default function generatePassword(): string {
  let password = "";
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*()";
  const length = 8;
  for (let index = 0; index < length; index++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
}
