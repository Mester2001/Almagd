
/**
 * WhatsApp Notification Service for Abu-Almagd Center
 */

const formatSudanPhone = (phone: string) => {
  let cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('0')) {
    cleaned = cleaned.substring(1);
  }
  if (!cleaned.startsWith('249') && (cleaned.length === 9)) {
    cleaned = '249' + cleaned;
  }
  return cleaned;
};

export const getWhatsAppLink = (customerPhone: string, bookingId: string, name: string, car: string, service: string, date: string, lang: 'ar' | 'en') => {
  const cleanPhone = formatSudanPhone(customerPhone);
  
  const messageAr = `مرحباً ${name}،
✅ تم استلام طلب حجزك في مركز أبو المجد الهندسي بنجاح!

🛠️ رقم الحجز: ${bookingId}
🚗 السيارة: ${car}
🔧 الخدمة: ${service}
📅 الموعد: ${date}

نحن في انتظارك بمركزنا في عطبرة.
📍 الموقع: عطبرة، المنطقة الصناعية الجديدة، شمال الجمارك.
شكراً لثقتك بنا!`;

  const messageEn = `Hello ${name},
✅ Your booking at Abu-Almagd Engineering Center has been received!

🛠️ Booking ID: ${bookingId}
🚗 Car: ${car}
🔧 Service: ${service}
📅 Date: ${date}

We look forward to seeing you at our center in Atbara.
📍 Location: Atbara, New Industrial Area, North of Customs.
Thank you for choosing us!`;

  const message = lang === 'ar' ? messageAr : messageEn;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
};

export const getStatusUpdateWhatsAppLink = (customerPhone: string, name: string, car: string, oldStatus: string, newStatus: string, lang: 'ar' | 'en') => {
  const cleanPhone = formatSudanPhone(customerPhone);
  
  const messageAr = `مرحباً ${name}،
📢 تحديث جديد بخصوص سيارتك (${car}) في مركز أبو المجد الهندسي:

🔄 تم تغيير الحالة من: [${oldStatus}]
➡️ إلى الحالة الحالية: [${newStatus}]

يمكنك تتبع تقدم العمل عبر موقعنا باستخدام رقم الحجز الخاص بك.
نعمل بكل جد لإنجاز المهمة بأفضل جودة.
شكراً لك!`;

  const messageEn = `Hello ${name},
📢 New update regarding your car (${car}) at Abu-Almagd Engineering Center:

🔄 Status changed from: [${oldStatus}]
➡️ To current status: [${newStatus}]

You can track progress on our website using your Booking ID.
We are working hard to ensure the best quality.
Thank you!`;

  const message = lang === 'ar' ? messageAr : messageEn;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
};

/**
 * إنشاء رابط فاتورة واتساب
 */
export const getInvoiceWhatsAppLink = (customerPhone: string, name: string, car: string, service: string, price: number, lang: 'ar' | 'en') => {
  const cleanPhone = formatSudanPhone(customerPhone);
  
  const messageAr = `مرحباً ${name}،
📄 فاتورة صيانة من مركز أبو المجد الهندسي:

🚗 السيارة: ${car}
🔧 الخدمة: ${service}
💰 الإجمالي: ${price.toLocaleString()} ج.س

شكراً لتعاملكم معنا. نتمنى لكم قيادة آمنة!`;

  const messageEn = `Hello ${name},
📄 Invoice from Abu-Almagd Engineering Center:

🚗 Vehicle: ${car}
🔧 Service: ${service}
💰 Total Amount: ${price.toLocaleString()} SDG

Thank you for choosing us. Drive safely!`;

  const message = lang === 'ar' ? messageAr : messageEn;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
};
