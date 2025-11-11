const axios = require('axios');

/**
 * Line Messaging API Handler
 * ช่วยส่งข้อความผ่าน Line Messaging API
 */

class LineMessagingAPI {
  constructor(channelAccessToken) {
    this.channelAccessToken = channelAccessToken;
    this.apiUrl = 'https://api.line.me/v2/bot/message/push';
    this.broadcastUrl = 'https://api.line.me/v2/bot/message/broadcast';
    this.headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.channelAccessToken}`
    };
  }

  /**
   * ส่งข้อความธรรมดา (Text Message)
   * @param {string} userId - Line User ID
   * @param {string} text - ข้อความที่ต้องการส่ง
   */
  async sendTextMessage(userId, text) {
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

      const response = await axios.post(this.apiUrl, payload, { headers: this.headers });
      console.log('ส่งข้อความสำเร็จ:', response.data);
      return response.data;
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการส่งข้อความ:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * ส่งข้อความกับปุ่ม (Button Message)
   * @param {string} userId - Line User ID
   * @param {string} text - ข้อความหลัก
   * @param {Array} buttons - อาร์เรย์ของปุ่ม
   */
  async sendButtonMessage(userId, text, buttons) {
    try {
      const payload = {
        to: userId,
        messages: [
          {
            type: 'template',
            altText: text,
            template: {
              type: 'buttons',
              text: text,
              actions: buttons
            }
          }
        ]
      };

      const response = await axios.post(this.apiUrl, payload, { headers: this.headers });
      console.log('ส่งข้อความปุ่มสำเร็จ:', response.data);
      return response.data;
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการส่งข้อความปุ่ม:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * ส่งรูปภาพ (Image Message)
   * @param {string} userId - Line User ID
   * @param {string} imageUrl - URL ของรูปภาพ
   * @param {string} previewUrl - URL สำหรับตัวอย่างรูป
   */
  async sendImageMessage(userId, imageUrl, previewUrl = imageUrl) {
    try {
      const payload = {
        to: userId,
        messages: [
          {
            type: 'image',
            originalContentUrl: imageUrl,
            previewImageUrl: previewUrl
          }
        ]
      };

      const response = await axios.post(this.apiUrl, payload, { headers: this.headers });
      console.log('ส่งรูปภาพสำเร็จ:', response.data);
      return response.data;
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการส่งรูปภาพ:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * ส่งข้อความ Carousel
   * @param {string} userId - Line User ID
   * @param {Array} columns - อาร์เรย์ของ carousel columns
   */
  async sendCarouselMessage(userId, columns) {
    try {
      const payload = {
        to: userId,
        messages: [
          {
            type: 'template',
            altText: 'Carousel',
            template: {
              type: 'carousel',
              columns: columns
            }
          }
        ]
      };

      const response = await axios.post(this.apiUrl, payload, { headers: this.headers });
      console.log('ส่งข้อความ Carousel สำเร็จ:', response.data);
      return response.data;
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการส่ง Carousel:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * ส่งข้อความไปยังกลุ่มแชท
   * @param {string} groupId - Line Group ID
   * @param {string} text - ข้อความที่ต้องการส่ง
   */
  async sendGroupMessage(groupId, text) {
    try {
      const payload = {
        to: groupId,
        messages: [
          {
            type: 'text',
            text: text
          }
        ]
      };

      const response = await axios.post(this.apiUrl, payload, { headers: this.headers });
      console.log('ส่งข้อความไปยังกลุ่มสำเร็จ:', response.data);
      return response.data;
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการส่งข้อความไปยังกลุ่ม:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * ส่งข้อความหลายรายการ (Multicast)
   * @param {Array} userIds - อาร์เรย์ของ Line User IDs
   * @param {string} text - ข้อความที่ต้องการส่ง
   */
  async sendMulticastMessage(userIds, text) {
    try {
      const payload = {
        to: userIds,
        messages: [
          {
            type: 'text',
            text: text
          }
        ]
      };

      const response = await axios.post(this.apiUrl, payload, { headers: this.headers });
      console.log('ส่งข้อความไปยังหลายรายสำเร็จ:', response.data);
      return response.data;
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการส่งข้อความไปยังหลายราย:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * ส่งข้อความแบบ Broadcast ไปยังผู้ใช้ทั้งหมด
   * @param {string} text - ข้อความที่ต้องการส่ง
   */
  async broadcastTextMessage(text) {
    try {
      const payload = {
        messages: [
          {
            type: 'text',
            text: text
          }
        ]
      };

      const response = await axios.post(this.broadcastUrl, payload, { headers: this.headers });
      console.log('Broadcast ข้อความสำเร็จ:', response.data);
      return response.data;
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการ Broadcast ข้อความ:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * ส่งข้อความแบบ Broadcast กับปุ่ม
   * @param {string} text - ข้อความหลัก
   * @param {Array} buttons - อาร์เรย์ของปุ่ม
   */
  async broadcastButtonMessage(text, buttons) {
    try {
      const payload = {
        messages: [
          {
            type: 'template',
            altText: text,
            template: {
              type: 'buttons',
              text: text,
              actions: buttons
            }
          }
        ]
      };

      const response = await axios.post(this.broadcastUrl, payload, { headers: this.headers });
      console.log('Broadcast ข้อความปุ่มสำเร็จ:', response.data);
      return response.data;
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการ Broadcast ข้อความปุ่ม:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * ส่งรูปภาพแบบ Broadcast
   * @param {string} imageUrl - URL ของรูปภาพ
   * @param {string} previewUrl - URL สำหรับตัวอย่างรูป
   */
  async broadcastImageMessage(imageUrl, previewUrl = imageUrl) {
    try {
      const payload = {
        messages: [
          {
            type: 'image',
            originalContentUrl: imageUrl,
            previewImageUrl: previewUrl
          }
        ]
      };

      const response = await axios.post(this.broadcastUrl, payload, { headers: this.headers });
      console.log('Broadcast รูปภาพสำเร็จ:', response.data);
      return response.data;
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการ Broadcast รูปภาพ:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * ส่ง Carousel แบบ Broadcast
   * @param {Array} columns - อาร์เรย์ของ carousel columns
   */
  async broadcastCarouselMessage(columns) {
    try {
      const payload = {
        messages: [
          {
            type: 'template',
            altText: 'Carousel Broadcast',
            template: {
              type: 'carousel',
              columns: columns
            }
          }
        ]
      };

      const response = await axios.post(this.broadcastUrl, payload, { headers: this.headers });
      console.log('Broadcast Carousel สำเร็จ:', response.data);
      return response.data;
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการ Broadcast Carousel:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * ส่ง Rich Menu เนื่องจากข้อความแบบ Broadcast
   * @param {string} text - ข้อความ
   */
  async broadcastFlexMessage(flexMessage) {
    try {
      const payload = {
        messages: [flexMessage]
      };

      const response = await axios.post(this.broadcastUrl, payload, { headers: this.headers });
      console.log('Broadcast Flex Message สำเร็จ:', response.data);
      return response.data;
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการ Broadcast Flex Message:', error.response?.data || error.message);
      throw error;
    }
  }
}

module.exports = LineMessagingAPI;
