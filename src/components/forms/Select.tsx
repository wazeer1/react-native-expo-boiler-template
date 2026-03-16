import React, { useState } from 'react';
import { View, TouchableOpacity, Modal, FlatList, SafeAreaView } from 'react-native';
import { Typography } from '../ui/Typography';
import { Icon } from '../ui/Icon';

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps {
  label?: string;
  options: SelectOption[];
  selectedValue: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  className?: string;
}

export function Select({
  label,
  options,
  selectedValue,
  onValueChange,
  placeholder = 'Select an option',
  error,
  className = ''
}: SelectProps) {
  
  const [modalVisible, setModalVisible] = useState(false);
  
  const selectedOption = options.find(opt => opt.value === selectedValue);

  const handleSelect = (value: string) => {
    onValueChange(value);
    setModalVisible(false);
  };

  return (
    <View className={`w-full mb-4 ${className}`}>
      {label && (
        <Typography variant="caption" weight="medium" className="mb-1.5 text-slate-700 dark:text-slate-300">
          {label}
        </Typography>
      )}
      
      <TouchableOpacity 
        activeOpacity={0.7}
        onPress={() => setModalVisible(true)}
        className={`flex-row items-center border rounded-xl bg-white dark:bg-slate-900 px-4 h-12
        ${error ? 'border-error' : 'border-slate-300 dark:border-slate-700'}`}
      >
        <Typography 
          variant="body" 
          className={`flex-1 ${!selectedOption ? 'text-slate-400' : 'text-slate-900 dark:text-slate-50'}`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </Typography>
        <Icon name="ChevronDown" size={20} color="#64748b" />
      </TouchableOpacity>
      
      {error && (
        <Typography variant="caption" className="mt-1.5 text-error">
          {error}
        </Typography>
      )}

      {/* Bottom Sheet Modal Representation */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/40">
          <TouchableOpacity 
            className="flex-1" 
            activeOpacity={1} 
            onPress={() => setModalVisible(false)} 
          />
          <View className="bg-white dark:bg-slate-900 rounded-t-3xl min-h-[40%] max-h-[80%] px-4 pb-8 pt-2">
            
            {/* Handle Drag */}
            <View className="w-12 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full self-center my-3" />
            
            <View className="flex-row justify-between items-center mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              <Typography variant="h3">{label || 'Select option'}</Typography>
              <TouchableOpacity onPress={() => setModalVisible(false)} className="p-2 -mr-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                <Icon name="X" size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  className="flex-row items-center justify-between py-4 border-b border-slate-100 dark:border-slate-800"
                  onPress={() => handleSelect(item.value)}
                >
                  <Typography 
                    variant="body" 
                    weight={selectedValue === item.value ? 'bold' : 'normal'}
                    className={selectedValue === item.value ? 'text-primary' : ''}
                  >
                    {item.label}
                  </Typography>
                  {selectedValue === item.value && (
                    <Icon name="Check" size={20} color="#007AFF" />
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
