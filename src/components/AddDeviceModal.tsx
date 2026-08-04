import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Input } from './Input';
import { Button } from './Button';

interface AddDeviceModalProps {
  visible: boolean;
  onClose: () => void;
}

const mockHomeWifiList = [
  { ssid: 'Home_WiFi_5G', signal: 'strong' },
  { ssid: 'AuraCare_Home_2.4G', signal: 'strong' },
  { ssid: 'AIS_Fibre_Family', signal: 'medium' },
  { ssid: 'TrueOnline_WiFi', signal: 'medium' },
];

export const AddDeviceModal: React.FC<AddDeviceModalProps> = ({ visible, onClose }) => {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const { addDevice } = useAuth();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [deviceName, setDeviceName] = useState('');
  const [locationName, setLocationName] = useState('');
  const [selectedSsid, setSelectedSsid] = useState('Home_WiFi_5G');
  const [wifiPassword, setWifiPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const resetState = () => {
    setStep(1);
    setDeviceName('');
    setLocationName('');
    setSelectedSsid('Home_WiFi_5G');
    setWifiPassword('');
    setLoading(false);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleFinishPairing = () => {
    if (!deviceName.trim()) {
      Alert.alert('กรุณากรอกข้อมูล', 'กรุณาระบุชื่ออุปกรณ์ก่อนเริ่มใช้งาน');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      addDevice({
        name: deviceName.trim(),
        location: locationName.trim() || 'ชั้น 1',
        status: 'normal',
        sensitivity: 'high',
        emergencyContact: '1669',
      });
      Alert.alert('เพิ่มอุปกรณ์สำเร็จ! 🎉', `อุปกรณ์ "${deviceName}" พร้อมใช้งานแล้วในระบบ`);
      handleClose();
    }, 1500);
  };

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={handleClose}>
      <View className="flex-1 bg-black/70 justify-end">
        <View
          style={{ backgroundColor: colors.surface }}
          className="w-full rounded-t-3xl p-6 h-5/6 flex-col justify-between"
        >
          {/* Header */}
          <View className="flex-row items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <View>
              <Text style={{ color: colors.text }} className="text-xl font-black">
                การเพิ่มอุปกรณ์ใหม่
              </Text>
              <Text style={{ color: colors.primary }} className="text-xs font-bold mt-0.5">
                ขั้นตอนที่ {step} จาก 3
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleClose}
              style={{ backgroundColor: colors.background }}
              className="w-9 h-9 rounded-full items-center justify-center border border-slate-200 dark:border-slate-800"
            >
              <Ionicons name="close" size={20} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Wizard Content */}
          <ScrollView showsVerticalScrollIndicator={false} className="flex-1 my-4">
            {step === 1 && (
              <View className="items-center py-6">
                <View
                  style={{ backgroundColor: colors.primaryLight }}
                  className="w-24 h-24 rounded-full items-center justify-center mb-6 border-2 border-emerald-300 dark:border-emerald-700"
                >
                  <Ionicons name="power" size={48} color={colors.primary} />
                </View>
                <Text style={{ color: colors.text }} className="text-lg font-bold text-center mb-2">
                  1. เสียบปลั๊กอุปกรณ์แล้วรออุปกรณ์พร้อมใช้งาน
                </Text>
                <Text style={{ color: colors.textSecondary }} className="text-sm text-center px-4 leading-6">
                  เสียบสายไฟเข้ากับตัวบอร์ดเซนเซอร์ Aura Care รอจนไฟสถานะสีเขียวกระพริบถี่ๆ (แสดงว่าพร้อมเข้าสู่โหมดเชื่อมต่อ Wi-Fi)
                </Text>
              </View>
            )}

            {step === 2 && (
              <View className="py-4">
                <View className="items-center mb-6">
                  <View
                    style={{ backgroundColor: colors.primaryLight }}
                    className="w-20 h-20 rounded-full items-center justify-center mb-4"
                  >
                    <Ionicons name="wifi" size={40} color={colors.primary} />
                  </View>
                  <Text style={{ color: colors.text }} className="text-lg font-bold text-center mb-2">
                    2. เชื่อมต่อโทรศัพท์กับเครือข่ายของอุปกรณ์
                  </Text>
                  <Text style={{ color: colors.textSecondary }} className="text-sm text-center px-2 leading-6">
                    ไปที่การตั้งค่า Wi-Fi ในมือถือ แล้วเลือกเชื่อมต่อ Wi-Fi ของอุปกรณ์ที่ขึ้นต้นด้วย:
                  </Text>
                </View>

                {/* Mock AP SSID Banner */}
                <View
                  style={{ backgroundColor: colors.background, borderColor: colors.primary }}
                  className="p-4 rounded-2xl border-2 border-dashed flex-row items-center justify-between mb-4"
                >
                  <View className="flex-row items-center">
                    <Ionicons name="hardware-chip" size={24} color={colors.primary} />
                    <Text style={{ color: colors.primary }} className="text-base font-black ml-3">
                      AuraCare_9876543210
                    </Text>
                  </View>
                  <View className="bg-emerald-500 px-2.5 py-1 rounded-full">
                    <Text className="text-white text-xs font-bold">AP Ready</Text>
                  </View>
                </View>

                <Text style={{ color: colors.textSecondary }} className="text-xs text-center">
                  * เมื่อเชื่อมต่อ Wi-Fi ของอุปกรณ์เสร็จแล้ว ให้กดปุ่ม "ถัดไป" ด้านล่าง
                </Text>
              </View>
            )}

            {step === 3 && (
              <View className="py-2">
                <Text style={{ color: colors.text }} className="text-lg font-bold mb-4">
                  3. ตั้งชื่อและเปลี่ยนเครือข่ายเข้ากับ Wi-Fi บ้าน
                </Text>

                <Input
                  label="ชื่ออุปกรณ์"
                  placeholder="เช่น ห้องนอนยาย, ห้องนั่งเล่น"
                  value={deviceName}
                  onChangeText={setDeviceName}
                />

                <Input
                  label="สถานที่ติดตั้ง"
                  placeholder="เช่น ชั้น 1 ฝั่งสวน"
                  value={locationName}
                  onChangeText={setLocationName}
                />

                {/* Mock Home Wi-Fi List */}
                <Text style={{ color: colors.textSecondary }} className="text-xs font-bold uppercase mb-2">
                  เลือก Wi-Fi บ้านที่จะให้อุปกรณ์เชื่อมต่อ:
                </Text>
                {mockHomeWifiList.map((item) => {
                  const isSelected = selectedSsid === item.ssid;
                  return (
                    <TouchableOpacity
                      key={item.ssid}
                      onPress={() => setSelectedSsid(item.ssid)}
                      activeOpacity={0.7}
                      style={{
                        backgroundColor: isSelected ? colors.primaryLight : colors.background,
                        borderColor: isSelected ? colors.primary : colors.border,
                      }}
                      className="p-3.5 rounded-xl border flex-row items-center justify-between mb-2"
                    >
                      <View className="flex-row items-center">
                        <Ionicons
                          name="wifi"
                          size={18}
                          color={isSelected ? colors.primary : colors.textSecondary}
                        />
                        <Text
                          style={{ color: isSelected ? colors.primary : colors.text }}
                          className="text-sm font-bold ml-2.5"
                        >
                          {item.ssid}
                        </Text>
                      </View>
                      {isSelected && <Ionicons name="checkmark-circle" size={20} color={colors.primary} />}
                    </TouchableOpacity>
                  );
                })}

                <View className="mt-2">
                  <Input
                    label="รหัสผ่าน Wi-Fi บ้าน"
                    placeholder="ระบุรหัสผ่าน Wi-Fi"
                    value={wifiPassword}
                    onChangeText={setWifiPassword}
                    secureTextEntry
                  />
                </View>
              </View>
            )}
          </ScrollView>

          {/* Action Footer Buttons */}
          <View className="flex-row space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            {step > 1 && (
              <TouchableOpacity
                onPress={() => setStep((prev) => (prev - 1) as any)}
                style={{ backgroundColor: colors.background, borderColor: colors.border }}
                className="flex-1 py-3.5 rounded-2xl items-center border mr-2"
              >
                <Text style={{ color: colors.text }} className="font-bold">
                  ย้อนกลับ
                </Text>
              </TouchableOpacity>
            )}

            {step < 3 ? (
              <Button
                title="ถัดไป ➔"
                onPress={() => setStep((prev) => (prev + 1) as any)}
                className="flex-1"
              />
            ) : (
              <Button
                title="บันทึกและเชื่อมต่ออุปกรณ์"
                onPress={handleFinishPairing}
                loading={loading}
                className="flex-1"
              />
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};
