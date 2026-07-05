import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

import DashboardScreen from "@/screens/DashboardScreen";
import ReplayScreen from "@/screens/ReplayScreen";
import BlockDetailScreen from "@/screens/BlockDetailScreen";
import AddBlockScreen from "@/screens/AddBlockScreen";
import WeeklyReportScreen from "@/screens/WeeklyReportScreen";
import InsightFeedScreen from "@/screens/InsightFeedScreen";
import SimulationScreen from "@/screens/SimulationScreen";
import PrototypeScreen from "@/screens/PrototypeScreen";
import ProfileScreen from "@/screens/ProfileScreen";
import GoalsScreen from "@/screens/GoalsScreen";
import SubscriptionScreen from "@/screens/SubscriptionScreen";
import OnboardingScreen from "@/screens/OnboardingScreen";
import SignInScreen from "@/screens/SignInScreen";
import SignUpScreen from "@/screens/SignUpScreen";
import ForgotPasswordScreen from "@/screens/ForgotPasswordScreen";
import ErrorBoundary from "@/components/ErrorBoundary";
import { useTheme } from "@/theme/ThemeProvider";
import { useAuthStore } from "@/stores/useAuthStore";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const AuthStackNav = createNativeStackNavigator();
const DayStackNav = createNativeStackNavigator();
const WeekStackNav = createNativeStackNavigator();
const InsightsStackNav = createNativeStackNavigator();
const ProfileStackNav = createNativeStackNavigator();

function DayStack() {
  return (
    <DayStackNav.Navigator>
      <DayStackNav.Screen name="Dashboard" options={{ headerShown: false }}>
        {(props) => (
          <ErrorBoundary>
            <DashboardScreen {...props} />
          </ErrorBoundary>
        )}
      </DayStackNav.Screen>
      <DayStackNav.Screen name="Replay">
        {(props) => (
          <ErrorBoundary>
            <ReplayScreen {...props} />
          </ErrorBoundary>
        )}
      </DayStackNav.Screen>
      <DayStackNav.Screen name="BlockDetail">
        {(props) => (
          <ErrorBoundary>
            <BlockDetailScreen {...props} />
          </ErrorBoundary>
        )}
      </DayStackNav.Screen>
      <DayStackNav.Screen name="AddBlock">
        {(props) => (
          <ErrorBoundary>
            <AddBlockScreen {...props} />
          </ErrorBoundary>
        )}
      </DayStackNav.Screen>
    </DayStackNav.Navigator>
  );
}

function WeekStack() {
  return (
    <WeekStackNav.Navigator>
      <WeekStackNav.Screen name="WeeklyReport" component={WeeklyReportScreen} options={{ title: "Semaine" }} />
    </WeekStackNav.Navigator>
  );
}

function InsightsStack() {
  return (
    <InsightsStackNav.Navigator>
      <InsightsStackNav.Screen name="InsightFeed" component={InsightFeedScreen} options={{ title: "Insights" }} />
      <InsightsStackNav.Screen name="Simulation" component={SimulationScreen} options={{ title: "Simulation" }} />
    </InsightsStackNav.Navigator>
  );
}

function ProfileStack() {
  return (
    <ProfileStackNav.Navigator>
      <ProfileStackNav.Screen name="ProfileMain" component={ProfileScreen} options={{ title: "Profil" }} />
      <ProfileStackNav.Screen name="Goals" component={GoalsScreen} options={{ title: "Objectifs" }} />
      <ProfileStackNav.Screen name="Subscription" component={SubscriptionScreen} options={{ title: "Abonnement" }} />
    </ProfileStackNav.Navigator>
  );
}

function MainTabs() {
  const { colors: themeColors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
            DayTab: "today-outline",
            WeekTab: "calendar-outline",
            InsightsTab: "bulb-outline",
            PrototypeTab: "tablet-portrait-outline",
            ProfileTab: "person-outline",
          };
          return <Ionicons name={icons[route.name] ?? "help"} size={size} color={color} />;
        },
        tabBarActiveTintColor: themeColors.primary,
        tabBarInactiveTintColor: themeColors.textTertiary,
        tabBarStyle: { backgroundColor: themeColors.surface },
        headerShown: false,
      })}
    >
      <Tab.Screen name="DayTab" component={DayStack} options={{ title: "Jour" }} />
      <Tab.Screen name="WeekTab" component={WeekStack} options={{ title: "Semaine" }} />
      <Tab.Screen name="InsightsTab" component={InsightsStack} options={{ title: "Insights" }} />
      <Tab.Screen name="PrototypeTab" component={PrototypeScreen} options={{ title: "Prototype" }} />
      <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ title: "Profil" }} />
    </Tab.Navigator>
  );
}

function AuthStack() {
  return (
    <AuthStackNav.Navigator screenOptions={{ headerShown: false }}>
      <AuthStackNav.Screen name="SignIn" component={SignInScreen} />
      <AuthStackNav.Screen name="SignUp" component={SignUpScreen} />
      <AuthStackNav.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </AuthStackNav.Navigator>
  );
}

export default function RootNavigator() {
  const session = useAuthStore((s) => s.session);
  const isLoading = useAuthStore((s) => s.isLoading);

  if (isLoading) return null;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {session ? (
        <>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="MainTabs" component={MainTabs} />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
