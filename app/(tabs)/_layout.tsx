import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="table"
        options={{
          title: 'table',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="multiply" color={color} />,
        }}
      />
      <Tabs.Screen
        name="lessthan"
        options={{
          title: 'lessthan',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="lessthan" color={color} />,
        }}
      />
    </Tabs>
  );
}
