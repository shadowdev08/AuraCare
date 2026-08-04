/**
 * Aura Care API Service Interface
 * 
 * This file wraps mock API endpoints. Backend developers can easily replace
 * the fetch/axios simulations with real production endpoints.
 */

const BASE_URL = 'https://api.auracare-iot.com/v1'; // Example URL

export interface ApiDeviceUpdatePayload {
  name: string;
  location: string;
  sensitivity: 'high' | 'medium' | 'low';
  emergencyContact: string;
}

export const apiService = {
  /**
   * User login verification
   */
  login: async (email: string, password: string): Promise<{ success: boolean; token?: string }> => {
    console.log(`[API POST] ${BASE_URL}/auth/login - payload:`, { email });
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          token: 'jwt-session-token-aura-care-xyz',
        });
      }, 1200);
    });
  },

  /**
   * Fetch connected devices status
   */
  getDevices: async (): Promise<any[]> => {
    console.log(`[API GET] ${BASE_URL}/devices`);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: '1',
            name: 'ห้องนอนยาย',
            location: 'ชั้น 1 ฝั่งสวน',
            status: 'normal',
            sensitivity: 'high',
            emergencyContact: '0891234567',
          },
          {
            id: '2',
            name: 'ห้องนั่งเล่นใหญ่',
            location: 'ชั้น 1 โถงกลาง',
            status: 'normal',
            sensitivity: 'medium',
            emergencyContact: '0897654321',
          },
          {
            id: '3',
            name: 'ห้องน้ำชั้นล่าง',
            location: 'ข้างบันไดหลัก',
            status: 'normal',
            sensitivity: 'high',
            emergencyContact: '1669',
          },
        ]);
      }, 1000);
    });
  },

  /**
   * Update device settings in database
   */
  updateDeviceSettings: async (deviceId: string, payload: ApiDeviceUpdatePayload): Promise<{ success: boolean }> => {
    console.log(`[API PUT] ${BASE_URL}/devices/${deviceId} - payload:`, payload);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 800);
    });
  },

  /**
   * Send Wi-Fi credentials to ESP32 webserver during setup
   */
  provisionDeviceWifi: async (ssid: string, pass: string): Promise<{ success: boolean }> => {
    // In local ESP32 AP Mode, the board runs a simple server (e.g. 192.168.4.1)
    const esp32LocalUrl = 'http://192.168.4.1/configure';
    console.log(`[Provisioning POST] ${esp32LocalUrl} - payload:`, { ssid });

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 2000);
    });
  },
};
