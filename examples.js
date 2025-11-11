/**
 * ตัวอย่างการใช้งาน Line Messaging API
 */

const LineMessagingAPI = require('./lineMessagingAPI');

// เริ่มต้น Line Messaging API ด้วย Channel Access Token
// คุณต้องไปรับ Token จาก Line Developers Console
const channelAccessToken = process.env.LINE_CHANNEL_ACCESS_TOKEN || 'YOUR_CHANNEL_ACCESS_TOKEN_HERE';
const lineAPI = new LineMessagingAPI(channelAccessToken);

/**
 * ตัวอย่าง 1: ส่งข้อความธรรมดา
 */
async function example1_sendTextMessage() {
  const userId = 'U1234567890abcdef1234567890abcdef'; // แทนที่ด้วย User ID จริง
  const message = 'สวัสดีค่ะ! นี่คือข้อความทดสอบจาก Line Messaging API';
  
  try {
    await lineAPI.sendTextMessage(userId, message);
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
  }
}

/**
 * ตัวอย่าง 2: ส่งข้อความกับปุ่ม
 */
async function example2_sendButtonMessage() {
  const userId = 'U1234567890abcdef1234567890abcdef';
  const text = 'คุณต้องการทำอะไร?';
  
  const buttons = [
    {
      type: 'postback',
      label: 'ตัวเลือก 1',
      data: 'action=option1'
    },
    {
      type: 'postback',
      label: 'ตัวเลือก 2',
      data: 'action=option2'
    },
    {
      type: 'uri',
      label: 'เยี่ยมเว็บไซต์',
      uri: 'https://www.example.com'
    }
  ];
  
  try {
    await lineAPI.sendButtonMessage(userId, text, buttons);
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
  }
}

/**
 * ตัวอย่าง 3: ส่งรูปภาพ
 */
async function example3_sendImageMessage() {
  const userId = 'U1234567890abcdef1234567890abcdef';
  const imageUrl = 'https://example.com/image.jpg';
  const previewUrl = 'https://example.com/image_preview.jpg';
  
  try {
    await lineAPI.sendImageMessage(userId, imageUrl, previewUrl);
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
  }
}

/**
 * ตัวอย่าง 4: ส่ง Carousel Message
 */
async function example4_sendCarouselMessage() {
  const userId = 'U1234567890abcdef1234567890abcdef';
  
  const columns = [
    {
      text: 'สินค้า 1',
      title: 'ราคา 100 บาท',
      actions: [
        {
          type: 'postback',
          label: 'ซื้อ',
          data: 'action=buy&product=1'
        }
      ]
    },
    {
      text: 'สินค้า 2',
      title: 'ราคา 200 บาท',
      actions: [
        {
          type: 'postback',
          label: 'ซื้อ',
          data: 'action=buy&product=2'
        }
      ]
    }
  ];
  
  try {
    await lineAPI.sendCarouselMessage(userId, columns);
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
  }
}

/**
 * ตัวอย่าง 5: ส่งข้อความไปยังกลุ่ม
 */
async function example5_sendGroupMessage() {
  const groupId = 'C1234567890abcdef1234567890abcdef';
  const message = 'สวัสดีทุกคน! นี่คือข้อความสำหรับกลุ่ม';
  
  try {
    await lineAPI.sendGroupMessage(groupId, message);
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
  }
}

/**
 * ตัวอย่าง 6: ส่งข้อความไปยังหลายราย (Multicast)
 */
async function example6_sendMulticastMessage() {
  const userIds = [
    'U1234567890abcdef1234567890abcdef',
    'U0987654321zyxwvut0987654321zyxwv'
  ];
  const message = 'ข้อความพิเศษสำหรับหลายคน';
  
  try {
    await lineAPI.sendMulticastMessage(userIds, message);
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
  }
}

/**
 * ตัวอย่าง 7: Broadcast ข้อความธรรมดาไปยังผู้ใช้ทั้งหมด
 */
async function example7_broadcastTextMessage() {
  const message = '🔔 ประกาศสำคัญ!\n\nขอบคุณที่ใช้บริการของเรา ❤️';
  
  try {
    await lineAPI.broadcastTextMessage(message);
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
  }
}

/**
 * ตัวอย่าง 8: Broadcast ข้อความกับปุ่ม
 */
async function example8_broadcastButtonMessage() {
  const text = '🎉 สินค้าใหม่เพิ่มเข้ามาแล้ว!\n\nต้องการดูรายละเอียด?';
  
  const buttons = [
    {
      type: 'postback',
      label: 'ดูสินค้า',
      data: 'action=view_product'
    },
    {
      type: 'postback',
      label: 'ลดราคา',
      data: 'action=show_discount'
    },
    {
      type: 'uri',
      label: 'ไปเว็บไซต์',
      uri: 'https://www.example.com/new-products'
    }
  ];
  
  try {
    await lineAPI.broadcastButtonMessage(text, buttons);
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
  }
}

/**
 * ตัวอย่าง 9: Broadcast รูปภาพ
 */
async function example9_broadcastImageMessage() {
  const imageUrl = 'https://example.com/promotion-image.jpg';
  const previewUrl = 'https://example.com/promotion-image-preview.jpg';
  
  try {
    await lineAPI.broadcastImageMessage(imageUrl, previewUrl);
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
  }
}

/**
 * ตัวอย่าง 10: Broadcast Carousel Message
 */
async function example10_broadcastCarouselMessage() {
  const columns = [
    {
      text: 'โปรโมชั่น 1',
      title: 'สินค้า A - 50% OFF',
      imageUrl: 'https://example.com/product-a.jpg',
      actions: [
        {
          type: 'postback',
          label: 'ซื้อตอนนี้',
          data: 'action=buy&product=A'
        }
      ]
    },
    {
      text: 'โปรโมชั่น 2',
      title: 'สินค้า B - ฟรีจัดส่ง',
      imageUrl: 'https://example.com/product-b.jpg',
      actions: [
        {
          type: 'postback',
          label: 'ซื้อตอนนี้',
          data: 'action=buy&product=B'
        }
      ]
    },
    {
      text: 'โปรโมชั่น 3',
      title: 'สินค้า C - 30% OFF',
      imageUrl: 'https://example.com/product-c.jpg',
      actions: [
        {
          type: 'postback',
          label: 'ซื้อตอนนี้',
          data: 'action=buy&product=C'
        }
      ]
    }
  ];
  
  try {
    await lineAPI.broadcastCarouselMessage(columns);
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
  }
}

/**
 * ตัวอย่าง 11: Broadcast Flex Message
 */
async function example11_broadcastFlexMessage() {
  const flexMessage = {
    type: 'flex',
    altText: 'ข้อความสำคัญ',
    contents: {
      type: 'bubble',
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          {
            type: 'text',
            text: 'ข่าวสารจากเรา',
            weight: 'bold',
            size: 'xl'
          },
          {
            type: 'text',
            text: 'ขอบคุณที่ติดตามเรา ❤️',
            size: 'sm',
            color: '#999999',
            margin: 'md'
          },
          {
            type: 'button',
            style: 'link',
            height: 'sm',
            action: {
              type: 'postback',
              label: 'ตอบกลับ',
              data: 'action=reply'
            }
          }
        ]
      }
    }
  };
  
  try {
    await lineAPI.broadcastFlexMessage(flexMessage);
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
  }
}

// ตัวเลือก: ที่คุณสามารถเรียกใช้ตัวอย่างตามต้องการ
// example1_sendTextMessage();
// example2_sendButtonMessage();
// example3_sendImageMessage();
// example4_sendCarouselMessage();
// example5_sendGroupMessage();
// example6_sendMulticastMessage();
// example7_broadcastTextMessage();
// example8_broadcastButtonMessage();
// example9_broadcastImageMessage();
// example10_broadcastCarouselMessage();
// example11_broadcastFlexMessage();

console.log('✅ Line Messaging API ทั้งหมด 11 ตัวอย่าง พร้อมใช้งาน');
console.log('📌 ให้ uncomment ฟังก์ชันที่ต้องการทดสอบ');

module.exports = {
  example1_sendTextMessage,
  example2_sendButtonMessage,
  example3_sendImageMessage,
  example4_sendCarouselMessage,
  example5_sendGroupMessage,
  example6_sendMulticastMessage,
  example7_broadcastTextMessage,
  example8_broadcastButtonMessage,
  example9_broadcastImageMessage,
  example10_broadcastCarouselMessage,
  example11_broadcastFlexMessage
};
