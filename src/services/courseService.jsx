import { db } from "../firebase";
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  orderBy,
} from "firebase/firestore";

// Escucha en tiempo real los cursos de un usuario (para Dashboard)
export const listenCoursesByUser = (uid, onChange, onError) => {
  const cursosRef = collection(db, "cursos");
  const q = query(
    cursosRef,
    where("uid", "==", uid),
    orderBy("createdAt", "desc")
  );

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const data = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      onChange(data);
    },
    (error) => {
      console.error("Error en listenCoursesByUser:", error);
      if (onError) onError(error);
    }
  );
  return unsubscribe;
};

// 🔹 Escucha en tiempo real todos los cursos públicos (para Cursos.jsx)
export const listenPublicCourses = (onChange, onError) => {
  const cursosRef = collection(db, "cursos");
  const q = query(cursosRef, orderBy("createdAt", "desc"));

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const data = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      onChange(data);
    },
    (error) => {
      console.error("Error en listenPublicCourses:", error);
      if (onError) onError(error);
    }
  );

  return unsubscribe;
};

// 🔹 Crear curso
export const createCourse = async (uid, { nombre, descripcion, precio, nivel }) => {
  const cursosRef = collection(db, "cursos");

  const payload = {
    nombre: nombre.trim(),
    descripcion: descripcion.trim(),
    precio,
    nivel,
    uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const docRef = await addDoc(cursosRef, payload);
  return docRef.id;
};

// 🔹 Actualizar curso
export const updateCourse = async (id, { nombre, descripcion, precio, nivel }) => {
  const docRef = doc(db, "cursos", id);

  const payload = {
    nombre: nombre.trim(),
    descripcion: descripcion.trim(),
    precio,
    nivel,
    updatedAt: serverTimestamp(),
  };

  await updateDoc(docRef, payload);
};

// 🔹 Eliminar curso
export const deleteCourseById = async (id) => {
  const docRef = doc(db, "cursos", id);
  await deleteDoc(docRef);
};