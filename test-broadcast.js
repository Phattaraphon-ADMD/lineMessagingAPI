/**
 * ไฟล์ทดสอบ Broadcast Function เดียว
 */

require('dotenv').config();
const LineMessagingAPI = require('./lineMessagingAPI');

// ใส่ Channel Access Token จริงของคุณ
const channelAccessToken = process.env.LINE_CHANNEL_ACCESS_TOKEN || 'YOUR_CHANNEL_ACCESS_TOKEN_HERE';
const lineAPI = new LineMessagingAPI(channelAccessToken);

/**
 * ทดสอบ Broadcast ข้อความธรรมดา
 */
async function testBroadcastText() {
  console.log('🚀 กำลังทดสอบ Broadcast Text Message...\n');
  
  const message = '🔔 ประกาศทดสอบ!\n\nนี่คือข้อความ Broadcast ทดสอบจาก Node.js ✨';
  
  try {
    const result = await lineAPI.broadcastTextMessage(message);
    console.log('✅ ส่ง Broadcast สำเร็จ!');
    console.log('📊 ผลลัพธ์:', result);
  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาด:', error.message);
  }
}

/**
 * ทดสอบ Broadcast ข้อความกับปุ่ม
 */
async function testBroadcastButton() {
  console.log('🚀 กำลังทดสอบ Broadcast Button Message...\n');
  
  const text = '🎯 เลือกตัวเลือก';
  const buttons = [
    {
      type: 'postback',
      label: '✅ ยาก',
      data: 'action=yes'
    },
    {
      type: 'postback',
      label: '❌ ไม่ยาก',
      data: 'action=no'
    }
  ];
  
  try {
    const result = await lineAPI.broadcastButtonMessage(text, buttons);
    console.log('✅ ส่ง Broadcast Button สำเร็จ!');
    console.log('📊 ผลลัพธ์:', result);
  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาด:', error.message);
  }
}

/**
 * ทดสอบ Broadcast รูปภาพ
 */
async function testBroadcastImage() {
  console.log('🚀 กำลังทดสอบ Broadcast Image Message...\n');
  
  const imageUrl = 'https://example.com/image.jpg';
  const previewUrl = 'https://example.com/image-preview.jpg';
  
  try {
    const result = await lineAPI.broadcastImageMessage(imageUrl, previewUrl);
    console.log('✅ ส่ง Broadcast Image สำเร็จ!');
    console.log('📊 ผลลัพธ์:', result);
  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาด:', error.message);
  }
}

/**
 * ทดสอบ Broadcast Carousel
 */
async function testBroadcastCarousel() {
  console.log('🚀 กำลังทดสอบ Broadcast Carousel Message...\n');
  
  const columns = [
    {
      text: 'สินค้า A',
      title: '💰 100 บาท',
      actions: [
        {
          type: 'postback',
          label: 'ซื้อ',
          data: 'action=buy&product=A'
        }
      ]
    },
    {
      text: 'สินค้า B',
      title: '💰 200 บาท',
      actions: [
        {
          type: 'postback',
          label: 'ซื้อ',
          data: 'action=buy&product=B'
        }
      ]
    }
  ];
  
  try {
    const result = await lineAPI.broadcastCarouselMessage(columns);
    console.log('✅ ส่ง Broadcast Carousel สำเร็จ!');
    console.log('📊 ผลลัพธ์:', result);
  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาด:', error.message);
  }
}

/**
 * ทดสอบ Broadcast Flex Message
 */
async function testBroadcastFlex() {
  console.log('🚀 กำลังทดสอบ Broadcast Flex Message...\n');
  
  const flexMessage = {
    type: 'flex',
    altText: 'ข้อความพิเศษ',
    contents: {
      type: 'bubble',
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          {
            type: 'text',
            text: '🎉 ยินดีต้อนรับ',
            weight: 'bold',
            size: 'xl'
          },
          {
            type: 'text',
            text: 'ขอบคุณที่เป็นส่วนหนึ่งของเรา',
            size: 'sm',
            color: '#999999',
            margin: 'md'
          }
        ]
      }
    }
  };
  
  try {
    const result = await lineAPI.broadcastFlexMessage(flexMessage);
    console.log('✅ ส่ง Broadcast Flex สำเร็จ!');
    console.log('📊 ผลลัพธ์:', result);
  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาด:', error.message);
  }
}

// เลือกฟังก์ชันที่ต้องการทดสอบ
// ลบ comment ออกจากฟังก์ชันที่ต้องการ

testBroadcastText();
// testBroadcastButton();
// testBroadcastImage();
// testBroadcastCarousel();
// testBroadcastFlex();

console.log('📝 ให้เลือกฟังก์ชันที่ต้องการทดสอบ:');
console.log('   1. testBroadcastText() - ส่งข้อความธรรมดา');
console.log('   2. testBroadcastButton() - ส่งข้อความกับปุ่ม');
console.log('   3. testBroadcastImage() - ส่งรูปภาพ');
console.log('   4. testBroadcastCarousel() - ส่ง Carousel');
console.log('   5. testBroadcastFlex() - ส่ง Flex Message');
console.log('\n💡 Tip: ให้ uncomment ฟังก์ชันที่ต้องการแล้ว npm start\n');

module.exports = {
  testBroadcastText,
  testBroadcastButton,
  testBroadcastImage,
  testBroadcastCarousel,
  testBroadcastFlex
};
