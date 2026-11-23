import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, updateProfile, User as FirebaseUser } from 'firebase/auth';
import { 
  initializeFirestore,
  getFirestore, 
  Firestore,
  doc, 
  getDoc, 
  getDocFromCache,
  setDoc, 
  updateDoc, 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  serverTimestamp, 
  getDocFromServer, 
  increment, 
  orderBy, 
  getDocs,
  writeBatch,
  deleteDoc
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

let dbInstance: Firestore;
try {
  dbInstance = initializeFirestore(
    app,
    { experimentalForceLongPolling: true },
    firebaseConfig.firestoreDatabaseId
  );
} catch {
  dbInstance = getFirestore(app, firebaseConfig.firestoreDatabaseId);
}
export const db = dbInstance;
export const googleProvider = new GoogleAuthProvider();

export { 
  signInWithPopup, 
  onAuthStateChanged, 
  collection, 
  onSnapshot, 
  addDoc, 
  serverTimestamp, 
  query, 
  where, 
  orderBy, 
  updateDoc, 
  doc, 
  setDoc,
  deleteDoc,
  increment,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  getDocs,
  getDocFromServer,
  writeBatch
};

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  role: 'user' | 'admin';
  credits: number;
  createdAt?: any;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType | 'create' | 'update' | 'delete' | 'list' | 'get' | 'write';
  path: string | null;
  authInfo: {
    userId: string;
    email: string;
    emailVerified: boolean;
    isAnonymous: boolean;
    tenantId?: string | null;
    providerInfo: { providerId: string; displayName: string; email: string; }[];
  }
}

export function handleFirestoreError(error: any, operationType: FirestoreErrorInfo['operationType'], path: string | null): never {
  const authInfo = auth.currentUser ? {
    userId: auth.currentUser.uid,
    email: auth.currentUser.email || '',
    emailVerified: auth.currentUser.emailVerified,
    isAnonymous: auth.currentUser.isAnonymous,
    tenantId: auth.currentUser.tenantId,
    providerInfo: auth.currentUser.providerData.map(p => ({
      providerId: p.providerId,
      displayName: p.displayName || '',
      email: p.email || '',
    }))
  } : {
    userId: 'unauthenticated',
    email: '',
    emailVerified: false,
    isAnonymous: false,
    tenantId: null,
    providerInfo: []
  };

  const errorInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo
  };

  console.error('Firestore Error: ', JSON.stringify(errorInfo));
  throw new Error(JSON.stringify(errorInfo));
}

export function isFirestorePermissionError(error: any): boolean {
  const msg = String(error?.message || error || '').toLowerCase();
  return error?.code === 'permission-denied' || msg.includes('missing or insufficient permissions') || msg.includes('permission-denied');
}

export type CategoryColor = 'blue' | 'orange' | 'violet' | 'emerald' | 'cyan' | 'rose';

export interface ServiceCategoryDoc {
  id: string;
  name: string;
  description?: string;
  color?: CategoryColor;
  status: 'active' | 'inactive';
  createdAt?: any;
}

export type ServiceOrderFieldType = 'text' | 'email' | 'tel' | 'number' | 'textarea';

export interface ServiceOrderField {
  key: string;
  label: string;
  type: ServiceOrderFieldType;
  placeholder?: string;
  required: boolean;
}

export interface OrderCustomInput {
  key: string;
  label: string;
  value: string;
}

export interface GsmService {
  id: string;
  name: string;
  description: string;
  price: number;
  basePrice?: number;
  category: string;
  status: 'active' | 'inactive';
  apiId?: string;
  groupName?: string;
  deliveryTime?: string;
  provider?: string;
  customFields?: ServiceOrderField[];
}

export interface Order {
  id: string;
  userId: string;
  userEmail?: string;
  serviceId: string;
  serviceName: string;
  imei: string;
  customInputs?: OrderCustomInput[];
  status: 'pending' | 'processing' | 'completed' | 'failed';
  cost: number;
  result?: string;
  createdAt: any;
}

export class FirestoreOfflineError extends Error {
  constructor(message = 'Firestore backend is currently unreachable.') {
    super(message);
    this.name = 'FirestoreOfflineError';
  }
}

export function isFirestoreOfflineError(error: any): boolean {
  if (error instanceof FirestoreOfflineError) return true;
  const msg = String(error?.message || error || '').toLowerCase();
  return error?.code === 'unavailable' || msg.includes('offline') || msg.includes('could not reach cloud firestore');
}

export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

testConnection();

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const docRef = doc(db, 'users', uid);
  try {
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as UserProfile;
    }
    return null;
  } catch (error: any) {
    if (isFirestoreOfflineError(error)) {
      try {
        const cachedSnap = await getDocFromCache(docRef);
        if (cachedSnap.exists()) {
          return cachedSnap.data() as UserProfile;
        }
      } catch {
        // Cache miss while offline
      }
      throw new FirestoreOfflineError('Firestore is offline while fetching user profile.');
    }
    handleFirestoreError(error, OperationType.GET, `users/${uid}`);
  }
}

export async function createUserProfile(user: FirebaseUser): Promise<UserProfile> {
  const docRef = doc(db, 'users', user.uid);
  try {
    // Verify document does not already exist so setDoc never triggers an update rule failure
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      return existingSnap.data() as UserProfile;
    }

    const isVerifiedBootstrappedAdmin = user.email === 'okwerokteltel@gmail.com' && user.emailVerified;
    const profile: UserProfile = {
      uid: user.uid,
      email: (user.email || '').slice(0, 254),
      displayName: (user.displayName || 'User').slice(0, 120),
      role: isVerifiedBootstrappedAdmin ? 'admin' : 'user',
      credits: isVerifiedBootstrappedAdmin ? 1000 : 0,
      createdAt: serverTimestamp(),
    };
    await setDoc(docRef, profile);
    return profile;
  } catch (error: any) {
    if (isFirestoreOfflineError(error)) {
      throw new FirestoreOfflineError('Firestore is offline while creating user profile.');
    }
    handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}`);
  }
}
