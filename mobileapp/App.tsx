import 'react-native-gesture-handler';
import { AuthProvider } from './src/shared/context/AuthContext';
import Navigation from './src/Navigation';

export default function App() {
  return (
    <AuthProvider>
      <Navigation />
    </AuthProvider>
  );
}
