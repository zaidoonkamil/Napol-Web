// ================================================================
// بياناتك الشخصية وروابط التواصل — عدّلها من هنا فقط
// Your personal info & contact links — edit them here only
// ================================================================

export const profile = {
  name: {
    ar: { first: 'زيدون', last: 'الزبيدي' },
    en: { first: 'Zaidoon', last: 'Al-Zubaidi' },
  },
  ghostName: 'ZAIDOON AL-ZUBAIDI',

  // رقم الواتساب بصيغة دولية بدون + أو مسافات
  whatsapp: '9647712671185',
  phone: '+964 771 267 1185',

  // ضع رابط حسابك في لينكد إن هنا (مثال: https://www.linkedin.com/in/your-handle)
  // إذا تركته فارغاً سيختفي زر لينكد إن تلقائياً
  linkedin: '',

  // بريد إلكتروني اختياري — إذا تركته فارغاً لن يظهر
  email: '',

  avatar: '/brand/avatar.webp',
};

export const whatsappLink = (text = '') =>
  `https://wa.me/${profile.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
