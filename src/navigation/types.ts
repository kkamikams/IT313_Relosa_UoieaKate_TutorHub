import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
    Sessions: undefined;
    MyBookings: undefined;
    Profile: undefined;
};

export type AppStackParamList = {
    Tabs: NavigatorScreenParams<TabParamList>;
    SessionDetails: { sessionId: number };
    BookSession: { sessionId: number };
};

export type AppStackParamList = {
    Login: undefined;
    Register: undefined;
};