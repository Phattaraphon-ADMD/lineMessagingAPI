# Line Messaging API - JavaScript Library

ไลบรารี่สำหรับส่งข้อความผ่าน Line Messaging API ด้วย JavaScript

## คุณสมบัติ

- ✅ ส่งข้อความธรรมดา (Text Message)
- ✅ ส่งข้อความกับปุ่ม (Button Message)
- ✅ ส่งรูปภาพ (Image Message)
- ✅ ส่ง Carousel Message
- ✅ ส่งข้อความไปยังกลุ่ม (Group Message)
- ✅ ส่งข้อความไปยังหลายราย (Multicast)
- ✅ **Broadcast ไปยังผู้ใช้ทั้งหมด** (Text, Button, Image, Carousel, Flex)

## การติดตั้ง

### 1. ติดตั้ง Dependencies

```bash
npm install
```

### 2. ตั้งค่า Channel Access Token

ไปที่ [Line Developers Console](https://developers.line.biz/) และสร้าง Messaging API Channel เพื่อรับ Channel Access Token

## การใช้งาน

### ตัวอย่างพื้นฐาน

```javascript
const LineMessagingAPI = require('./lineMessagingAPI');

// เริ่มต้น API ด้วย Channel Access Token
const lineAPI = new LineMessagingAPI('YOUR_CHANNEL_ACCESS_TOKEN');

// ส่งข้อความธรรมดา
await lineAPI.sendTextMessage('USER_ID', 'สวัสดี!');
```

### 1. ส่งข้อความธรรมดา

```javascript
await lineAPI.sendTextMessage(userId, 'ข้อความของคุณ');
```

### 2. ส่งข้อความกับปุ่ม

```javascript
const buttons = [
  {
    type: 'postback',
    label: 'ตัวเลือก 1',
    data: 'action=option1'
  },
  {
    type: 'uri',
    label: 'เยี่ยมเว็บไซต์',
    uri: 'https://www.example.com'
  }
];

await lineAPI.sendButtonMessage(userId, 'เลือกตัวเลือก', buttons);
```

### 3. ส่งรูปภาพ

```javascript
await lineAPI.sendImageMessage(
  userId,
  'https://example.com/image.jpg',
  'https://example.com/image_preview.jpg'
);
```

### 4. ส่ง Carousel Message

```javascript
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

await lineAPI.sendCarouselMessage(userId, columns);
```

### 5. ส่งข้อความไปยังกลุ่ม

```javascript
await lineAPI.sendGroupMessage(groupId, 'ข้อความสำหรับกลุ่ม');
```

### 6. ส่งข้อความไปยังหลายราย (Multicast)

```javascript
const userIds = ['USER_ID_1', 'USER_ID_2', 'USER_ID_3'];
await lineAPI.sendMulticastMessage(userIds, 'ข้อความสำหรับหลายคน');
```

### 7. Broadcast ข้อความธรรมดา (ไปยังผู้ใช้ทั้งหมด)

```javascript
await lineAPI.broadcastTextMessage('🔔 ประกาศสำคัญ!');
```

### 8. Broadcast ข้อความกับปุ่ม

```javascript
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
  }
];

await lineAPI.broadcastButtonMessage('เลือกตัวเลือก', buttons);
```

### 9. Broadcast รูปภาพ

```javascript
await lineAPI.broadcastImageMessage(
  'https://example.com/image.jpg',
  'https://example.com/image_preview.jpg'
);
```

### 10. Broadcast Carousel Message

```javascript
const columns = [
  {
    text: 'สินค้า 1',
    title: 'ราคา 100 บาท',
    actions: [{ type: 'postback', label: 'ซื้อ', data: 'action=buy&product=1' }]
  }
];

await lineAPI.broadcastCarouselMessage(columns);
```

### 11. Broadcast Flex Message

```javascript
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
          text: 'สวัสดีค่ะ',
          weight: 'bold',
          size: 'xl'
        }
      ]
    }
  }
};

await lineAPI.broadcastFlexMessage(flexMessage);
```

## วิธีการได้ Channel Access Token

1. เข้าไป [Line Developers Console](https://developers.line.biz/)
2. สร้าง Messaging API Channel ใหม่
3. ไปที่ Channel Settings → Messaging API
4. หา Channel Access Token แล้วคัดลอก

## Error Handling

ทุก method จะ throw error ถ้าเกิดปัญหา โดยสามารถ catch ได้:

```javascript
try {
  await lineAPI.sendTextMessage(userId, 'ข้อความ');
} catch (error) {
  console.error('เกิดข้อผิดพลาด:', error.response?.data || error.message);
}
```

## หมายเหตุสำคัญ

- ⚠️ ห้ามเปิดเผย Channel Access Token บนที่สาธารณะ
- ⚠️ ใช้ environment variables เพื่อเก็บ Token อย่างปลอดภัย
- ⚠️ ตรวจสอบให้แน่ใจว่า User ID หรือ Group ID ถูกต้อง

## ตัวอย่างเพิ่มเติม

ดูไฟล์ `examples.js` สำหรับตัวอย่างเพิ่มเติม

## License

MIT
