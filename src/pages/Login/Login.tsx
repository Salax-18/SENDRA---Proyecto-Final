
import { useState, type FormEvent } from 'react';
import { IonContent, IonIcon, IonPage } from '@ionic/react';
import {
  arrowBackOutline,
  eyeOutline,
  eyeOffOutline
} from 'ionicons/icons';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';

import { auth } from '../../firebase/config';
import loginPhoto from '../../assets/images/Login-Photo.jpg';
import styles from './Login.module.scss';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');

    try {
      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      navigate('/explore', { replace: true });

    } catch (error: unknown) {
      const firebaseError = error as { code?: string };

      switch (firebaseError.code) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
          setMessage('El correo o la contraseña son incorrectos.');
          break;

        case 'auth/invalid-email':
          setMessage('Por favor, verifica tu correo electrónico.');
          break;

        case 'auth/too-many-requests':
          setMessage('Demasiados intentos. Inténtalo más tarde.');
          break;

        case 'auth/network-request-failed':
          setMessage('No fue posible conectar. Revisa tu conexión.');
          break;

        default:
          setMessage('No fue posible iniciar sesión. Inténtalo nuevamente.');
          console.error('Error de inicio de sesión:', error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen className={styles.loginContent}>
        <div className={styles.loginPage}>
          <div
            className={styles.hero}
            style={{ backgroundImage: `url(${loginPhoto})` }}
          >
            <button
              className={styles.backButton}
              onClick={() => navigate(-1)}
              aria-label="Volver"
            >
              <IonIcon icon={arrowBackOutline} />
            </button>
          </div>

          <main className={styles.formContainer}>
            <header className={styles.heading}>
              <h1>DE VUELTA AL SENDERO</h1>
              <p>Inicia sesión para continuar tu progreso.</p>
            </header>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label htmlFor="login-email">
                  CORREO ELECTRÓNICO
                </label>
                <input
                  id="login-email"
                  type="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="login-password">
                  CONTRASEÑA
                </label>

                <div className={styles.passwordField}>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword
                        ? 'Ocultar contraseña'
                        : 'Mostrar contraseña'
                    }
                  >
                    <IonIcon
                      icon={showPassword ? eyeOffOutline : eyeOutline}
                    />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className={styles.submitButton}
                disabled={loading}
              >
                {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
              </button>
            </form>

            <button
              type="button"
              className={styles.demoButton}
              onClick={() => setMessage(
                'La cuenta de demostración estará disponible próximamente.'
              )}
            >
              Entrar con cuenta de demostración
            </button>

            {message && (
              <p role="alert" className={styles.message}>
                {message}
              </p>
            )}

            <p className={styles.registerPrompt}>
              ¿No tienes cuenta?{' '}
              <button
                type="button"
                onClick={() => navigate('/register')}
              >
                Crear cuenta
              </button>
            </p>
          </main>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;
