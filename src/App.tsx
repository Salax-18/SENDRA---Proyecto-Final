
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Navigate, Route } from 'react-router-dom';

import Welcome from './pages/Welcome/welcome';
import Explore from './pages/Explore/Explore';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Progress from './pages/Progress/Progress';
import Profile from './pages/Profile/Profile';
import RouteDetail from './pages/RouteDetail/RouteDetail';
import RecordHike from './pages/RecordHike/RecordHike';
import CameraPage from './pages/Camera/Camera';

import { AuthProvider } from './context/AuthContext';

// Ionic CSS
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';


// Theme
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <AuthProvider>
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/" element={<Navigate to="/welcome" replace />} />
          <Route path="/route/:routeId" element={<RouteDetail />} />
          <Route path="/record/:routeId" element={<RecordHike />} />
          <Route path="/camera" element={<CameraPage />} />
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  </AuthProvider>
);

export default App;
