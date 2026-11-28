
import { useState, type FormEvent } from 'react';
import { IonContent, IonIcon, IonPage } from '@ionic/react';
import { arrowBackOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { useNavigate } from 'react-router-dom';
import {
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import {
  doc,
  setDoc,
  serverTimestamp
} from 'firebase/firestore';

import { auth, db } from '../../firebase/config';
import registerPhoto from '../../assets/images/Registro-Photo.jpg';
import styles from './Register.module.scss';

const Register: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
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

      // Crear usuario en Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const user = userCredential.user;

      // Guardar el nombre en el perfil de autenticación
      await updateProfile(user, {
        displayName: name.trim()
      });

      // Crear documento del usuario en Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        name: name.trim(),
        email: user.email,
        favorites: [],
        createdAt: serverTimestamp()
      });

      // Ir a Explore después del registro
      navigate('/explore', { replace: true });

    } catch (error: unknown) {
      const firebaseError = error as { code?: string };

      switch (firebaseError.code) {
        case 'auth/email-already-in-use':
          setMessage('Este correo ya tiene una cuenta registrada.');
          break;
        case 'auth/invalid-email':
          setMessage('Por favor, verifica que el correo sea válido.');
          break;
        case 'auth/weak-password':
          setMessage('La contraseña debe tener al menos 6 caracteres.');
          break;
        case 'auth/network-request-failed':
          setMessage('No fue posible conectar. Revisa tu conexión a internet.');
          break;
        default:
          setMessage('Ocurrió un error al crear tu cuenta. Inténtalo nuevamente.');
          console.error('Error de registro:', error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen className={styles.registerContent}>
        <div className={styles.registerPage}>
          <div
            className={styles.hero}
            style={{ backgroundImage: `url(${registerPhoto})` }}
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
              <h1>EMPIEZA TU ASCENSO</h1>
              <p>Solo necesitamos tres datos básicos.</p>
            </header>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label htmlFor="register-name">NOMBRE</label>
                <input
                  id="register-name"
                  type="text"
                  placeholder="¿Cómo te llamas?"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  autoComplete="name"
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="register-email">CORREO ELECTRÓNICO</label>
                <input
                  id="register-email"
                  type="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="register-password">CONTRASEÑA</label>
                <div className={styles.passwordField}>
                  <input
                    id="register-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Mínimo 6 caracteres"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    minLength={6}
                    required
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  >
                    <IonIcon icon={showPassword ? eyeOffOutline : eyeOutline} />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className={styles.submitButton}
                disabled={loading}
              >
                {loading ? 'Creando cuenta...' : 'Crear cuenta'}
              </button>

              {message && (
                <p role="alert" className={styles.message}>
                  {message}
                </p>
              )}
            </form>

            <p className={styles.loginPrompt}>
              ¿Ya tienes una cuenta?{' '}
              <button type="button" onClick={() => navigate('/login')}>
                Inicia sesión
              </button>
            </p>
          </main>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Register;
