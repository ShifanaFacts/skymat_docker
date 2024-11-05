// utils/encrypt.js
import CryptoJS from 'crypto-js';

// Replace 'your_secret_key' with your actual secret key
const SECRET_KEY = 'enCrypt#pg/txn!d';

export const encryptData = (data) => {
  return CryptoJS.AES.encrypt(data, SECRET_KEY).toString();
};

export const decryptData = (encryptedData) => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};
