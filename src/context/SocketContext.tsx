import React, { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  notifications: Notification[];
  clearNotifications: () => void;
}

interface Notification {
  id: string;
  type: 'swap-request' | 'swap-response' | 'trust-score' | 'event-update';
  message: string;
  data: any;
  timestamp: Date;
  read: boolean;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: false,
  notifications: [],
  clearNotifications: () => {},
});

export const useSocket = () => useContext(SocketContext);

interface SocketProviderProps {
  children: React.ReactNode;
}

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      return;
    }

    // Initialize socket connection
    const newSocket = io('http://localhost:5000', {
      auth: {
        token,
      },
      transports: ['websocket', 'polling'],
    });

    newSocket.on('connect', () => {
      console.log('✅ Connected to real-time notifications');
      setIsConnected(true);
    });

    newSocket.on('disconnect', () => {
      console.log('❌ Disconnected from real-time notifications');
      setIsConnected(false);
    });

    newSocket.on('connected', (data) => {
      console.log('🔔', data.message);
    });

    // Handle swap request notification
    newSocket.on('swap:new-request', (data) => {
      console.log('📨 New swap request:', data);
      
      const notification: Notification = {
        id: `swap-req-${data.id}-${Date.now()}`,
        type: 'swap-request',
        message: `${data.requester.name} wants to swap slots with you!`,
        data,
        timestamp: new Date(),
        read: false,
      };

      setNotifications((prev) => [notification, ...prev]);
      
      // Show browser notification if permitted
      if (Notification.permission === 'granted') {
        new Notification('New Swap Request', {
          body: notification.message,
          icon: '/favicon.ico',
        });
      }
    });

    // Handle swap response notification
    newSocket.on('swap:response', (data) => {
      console.log('📨 Swap response:', data);
      
      const message = data.accepted
        ? `${data.responder.name} accepted your swap request! 🎉`
        : `${data.responder.name} rejected your swap request.`;

      const notification: Notification = {
        id: `swap-resp-${data.id}-${Date.now()}`,
        type: 'swap-response',
        message,
        data,
        timestamp: new Date(),
        read: false,
      };

      setNotifications((prev) => [notification, ...prev]);
      
      // Show browser notification if permitted
      if (Notification.permission === 'granted') {
        new Notification(data.accepted ? 'Swap Accepted!' : 'Swap Rejected', {
          body: message,
          icon: '/favicon.ico',
        });
      }
    });

    // Handle trust score update
    newSocket.on('trust-score:updated', (data) => {
      console.log('📊 Trust score updated:', data);
      
      const notification: Notification = {
        id: `trust-${Date.now()}`,
        type: 'trust-score',
        message: `Your trust score was updated to ${data.trustScore.toFixed(1)}`,
        data,
        timestamp: new Date(),
        read: false,
      };

      setNotifications((prev) => [notification, ...prev]);
    });

    // Handle event update
    newSocket.on('event:updated', (data) => {
      console.log('📅 Event updated:', data);
      
      const notification: Notification = {
        id: `event-${data.id}-${Date.now()}`,
        type: 'event-update',
        message: `Event "${data.title}" was updated`,
        data,
        timestamp: new Date(),
        read: false,
      };

      setNotifications((prev) => [notification, ...prev]);
    });

    setSocket(newSocket);

    // Request browser notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    return () => {
      newSocket.close();
    };
  }, []);

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        isConnected,
        notifications,
        clearNotifications,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};
