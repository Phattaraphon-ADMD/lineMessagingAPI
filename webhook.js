/**
 * Express.js Webhook for Line Messaging API
 * ตัวอย่างการใช้ webhook เพื่อรับและตอบสนองข้อความจาก Line
 */

const express = require('express');
const axios = require('axios');
const app = express();

// เตรียมการใช้งาน JSON parser middleware
app.use(express.json());

// ตั้งค่าค่าคงที่
const CHANNEL_ACCESS_TOKEN = 'YOUR_CHANNEL_ACCESS_TOKEN_HERE';
const CHANNEL_SECRET = 'YOUR_CHANNEL_SECRET_HERE';

const LINE_MESSAGING_API = 'https://api.line.biz/v1/bot/message';

/**
 * Webhook endpoint สำหรับรับข้อความจาก Line
 */
app.post('/webhook', (req, res) => {
  // ตรวจสอบว่าข้อมูลที่ได้รับถูกต้อง
  const events = req.body.events;
  
  if (!events) {
    return res.status(200).json({ message: 'No events' });
  }

  // ประมวลผลแต่ละ event
  events.forEach(event => {
    console.log('📨 Event ที่ได้รับ:', JSON.stringify(event, null, 2));

    // ตรวจสอบประเภท event
    if (event.type === 'message') {
      handleMessage(event);
    } else if (event.type === 'postback') {
      handlePostback(event);
    } else if (event.type === 'join') {
      handleJoin(event);
    } else if (event.type === 'follow') {
      handleFollow(event);
    }
  });

  res.status(200).json({ message: 'OK' });
});

/**
 * จัดการข้อความธรรมดา
 */
async function handleMessage(event) {
  const userId = event.source.userId;
  const messageType = event.message.type;
  const messageText = event.message.text;

  console.log(`👤 ผู้ใช้: ${userId}`);
  console.log(`📝 ประเภท: ${messageType}`);
  console.log(`💬 ข้อความ: ${messageText}`);

  // ตอบสนองต่างๆ ตามประเภทข้อความ
  if (messageType === 'text') {
    await handleTextMessage(userId, messageText);
  } else if (messageType === 'image') {
    await replyMessage(userId, '📸 ขอบคุณที่ส่งรูปภาพมา!');
  } else if (messageType === 'video') {
    await replyMessage(userId, '🎬 ขอบคุณที่ส่งวิดีโอมา!');
  } else if (messageType === 'sticker') {
    await replyMessage(userId, '😊 สติกเกอร์ที่สวยงามจัง!');
  }
}

/**
 * จัดการข้อความข้อความธรรมดา
 */
async function handleTextMessage(userId, messageText) {
  let responseMessage = '';

  // ตัวอย่างการตอบสนองตามคำสำคัญ
  if (messageText.includes('สวัสดี') || messageText.includes('Hello')) {
    responseMessage = 'สวัสดีค่ะ! 👋\n\nฉันสามารถช่วยอะไรคุณได้บ้าง?';
  } 
  else if (messageText.includes('ช่วยเหลือ')) {
    responseMessage = `🆘 คำสั่งที่ฉันรู้:\n\n/ราคา - ดูราคาสินค้า\n/สั่งซื้อ - สั่งซื้อสินค้า\n/ติดต่อ - ติดต่อเรา\n/เกี่ยวกับ - เกี่ยวกับเรา`;
  }
  else if (messageText.includes('ราคา')) {
    responseMessage = '💰 ราคาสินค้า:\n\nสินค้า A - 100 บาท\nสินค้า B - 200 บาท\nสินค้า C - 300 บาท';
  }
  else if (messageText.includes('ติดต่อ')) {
    responseMessage = '📞 ติดต่อเรา:\n\n☎️ 02-1234-5678\n📧 support@example.com\n🕐 เวลาทำการ: 9.00-17.00 น.';
  }
  else {
    responseMessage = `ขอบคุณสำหรับข้อความของคุณ: "${messageText}"\n\nหากต้องการช่วยเหลือ พิมพ์ "ช่วยเหลือ" ค่ะ 😊`;
  }

  await replyMessage(userId, responseMessage);
}

/**
 * จัดการ Postback (เมื่อผู้ใช้คลิกปุ่ม)
 */
async function handlePostback(event) {
  const userId = event.source.userId;
  const postbackData = event.postback.data;

  console.log(`📤 Postback: ${postbackData}`);

  // แยกข้อมูล postback
  const params = new URLSearchParams(postbackData);
  const action = params.get('action');

  let responseMessage = '';

  switch (action) {
    case 'buy':
      responseMessage = '✅ คุณได้คลิกซื้อสินค้าแล้ว!\n\nกรุณารอเพื่อการยืนยันคำสั่งซื้อ';
      break;
    case 'cancel':
      responseMessage = '❌ คุณได้ยกเลิกคำสั่งซื้อแล้ว';
      break;
    case 'help':
      responseMessage = '🆘 ใช่ค่ะ ฉันช่วยคุณได้! พิมพ์ข้อความบอกปัญหาของคุณ';
      break;
    default:
      responseMessage = `ขอบคุณสำหรับการเลือก: ${action}`;
  }

  await replyMessage(userId, responseMessage);
}

/**
 * จัดการ Join (เมื่อบอท join ลงในกลุ่ม)
 */
async function handleJoin(event) {
  const groupId = event.source.groupId;
  const message = '👋 สวัสดีค่ะ! ขอบคุณที่เชิญเข้ามา\n\nพิมพ์ "ช่วยเหลือ" เพื่อดูคำสั่ง';

  await sendMessage(groupId, message);
}

/**
 * จัดการ Follow (เมื่อผู้ใช้ Add บอท)
 */
async function handleFollow(event) {
  const userId = event.source.userId;
  const message = '🙏 ขอบคุณที่ Add ฉันเข้า!\n\nพิมพ์ "ช่วยเหลือ" เพื่อดูคำสั่งต่างๆ ค่ะ';

  await replyMessage(userId, message);
}

/**
 * ส่งข้อความตอบกลับ (Reply API)
 */
async function replyMessage(userId, text) {
  try {
    const payload = {
      to: userId,
      messages: [
        {
          type: 'text',
          text: text
        }
      ]
    };

    await axios.post(LINE_MESSAGING_API, payload, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${CHANNEL_ACCESS_TOKEN}`
      }
    });

    console.log('✅ ส่งข้อความตอบกลับสำเร็จ');
  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาด:', error.response?.data || error.message);
  }
}

/**
 * ส่งข้อความทั่วไป (Push API)
 */
async function sendMessage(userId, text) {
  try {
    const payload = {
      to: userId,
      messages: [
        {
          type: 'text',
          text: text
        }
      ]
    };

    await axios.post(LINE_MESSAGING_API, payload, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${CHANNEL_ACCESS_TOKEN}`
      }
    });

    console.log('✅ ส่งข้อความสำเร็จ');
  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาด:', error.response?.data || error.message);
  }
}

/**
 * Health check endpoint
 */
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Line Messaging API Webhook is running ✅',
    timestamp: new Date().toISOString()
  });
});

/**
 * เริ่มต้น Server
 */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server เริ่มทำงานที่ port ${PORT}`);
  console.log(`📍 Webhook URL: http://localhost:${PORT}/webhook`);
  console.log(`💡 ตั้งค่า webhook URL นี้ใน Line Developers Console`);
});

module.exports = app;
