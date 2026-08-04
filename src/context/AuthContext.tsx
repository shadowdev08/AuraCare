import React, { createContext, useContext, useState, useEffect } from 'react';

export type DeviceStatus = 'no_person' | 'normal' | 'fall_warning' | 'fall_emergency';

export interface Device {
  id: string;
  name: string;
  location: string;
  status: DeviceStatus;
  fallDuration: number; // in seconds
  sensitivity: 'high' | 'medium' | 'low';
  emergencyContact: string;
}

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: string;
  avatarIcon?: string;
  avatarUri?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoggedIn: boolean;
  devices: Device[];
  login: (email?: string, password?: string) => void;
  logout: () => void;
  register: (username: string, email: string, pass: string) => void;
  updateDevices: (updater: (prev: Device[]) => Device[]) => void;
  renameDevice: (id: string, newName: string) => void;
  deleteDevice: (id: string) => void;
  addDevice: (device: Omit<Device, 'id' | 'fallDuration'>) => void;
  setDeviceStatus: (id: string, status: DeviceStatus) => void;
  updateProfile: (data: { username?: string; email?: string; avatarIcon?: string; avatarUri?: string }) => void;
}

const initialSampleDevices: Device[] = [
  {
    id: 'dev_1',
    name: 'ห้องนอนคุณยาย',
    location: 'ชั้น 1 ฝั่งสวน',
    status: 'normal',
    fallDuration: 0,
    sensitivity: 'high',
    emergencyContact: '0891234567',
  },
  {
    id: 'dev_2',
    name: 'ห้องนั่งเล่นใหญ่',
    location: 'ชั้น 1 โถงกลาง',
    status: 'no_person',
    fallDuration: 0,
    sensitivity: 'medium',
    emergencyContact: '0897654321',
  },
  {
    id: 'dev_3',
    name: 'ห้องน้ำชั้นล่าง',
    location: 'ข้างบันไดหลัก',
    status: 'fall_warning',
    fallDuration: 8,
    sensitivity: 'high',
    emergencyContact: '1669',
  },
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>({
    id: 'u_1',
    username: 'คุณสมชาย',
    email: 'test@auracare.com',
    role: 'ผู้ดูแลหลัก',
    avatarIcon: 'person',
  });

  const [devices, setDevices] = useState<Device[]>(initialSampleDevices);

  useEffect(() => {
    const interval = setInterval(() => {
      setDevices((prevDevices) =>
        prevDevices.map((device) => {
          if (device.status === 'fall_warning' || device.status === 'fall_emergency') {
            const nextDuration = device.fallDuration + 1;
            const nextStatus: DeviceStatus = nextDuration >= 20 ? 'fall_emergency' : 'fall_warning';
            return {
              ...device,
              fallDuration: nextDuration,
              status: nextStatus,
            };
          }
          return device;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const login = (email?: string, password?: string) => {
    setUser({
      id: 'u_1',
      username: 'คุณสมชาย',
      email: email || 'test@auracare.com',
      role: 'ผู้ดูแลหลัก',
      avatarIcon: 'person',
    });
    setDevices(initialSampleDevices);
  };

  const register = (username: string, email: string, pass: string) => {
    setUser({
      id: `u_${Date.now()}`,
      username: username || 'ผู้ใช้ใหม่',
      email: email || 'user@auracare.com',
      role: 'สมาชิกใหม่',
      avatarIcon: 'person',
    });
    setDevices([]);
  };

  const logout = () => {
    setUser(null);
    setDevices([]);
  };

  const updateDevices = (updater: (prev: Device[]) => Device[]) => {
    setDevices(updater);
  };

  const renameDevice = (id: string, newName: string) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, name: newName } : d))
    );
  };

  const deleteDevice = (id: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== id));
  };

  const addDevice = (deviceData: Omit<Device, 'id' | 'fallDuration'>) => {
    const newDev: Device = {
      ...deviceData,
      id: `dev_${Date.now()}`,
      fallDuration: 0,
    };
    setDevices((prev) => [...prev, newDev]);
  };

  const setDeviceStatus = (id: string, status: DeviceStatus) => {
    setDevices((prev) =>
      prev.map((d) => {
        if (d.id === id) {
          const isFall = status === 'fall_warning' || status === 'fall_emergency';
          return {
            ...d,
            status,
            fallDuration: isFall ? (d.fallDuration > 0 ? d.fallDuration : 1) : 0,
          };
        }
        return d;
      })
    );
  };

  const updateProfile = (data: { username?: string; email?: string; avatarIcon?: string; avatarUri?: string }) => {
    setUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        username: data.username !== undefined ? data.username : prev.username,
        email: data.email !== undefined ? data.email : prev.email,
        avatarIcon: data.avatarIcon !== undefined ? data.avatarIcon : prev.avatarIcon,
        avatarUri: data.avatarUri !== undefined ? data.avatarUri : prev.avatarUri,
      };
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: user !== null,
        devices,
        login,
        logout,
        register,
        updateDevices,
        renameDevice,
        deleteDevice,
        addDevice,
        setDeviceStatus,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
