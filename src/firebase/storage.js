// src/firebase/storage.js
// Utilities for Firebase Storage: upload product images, get download URLs

import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  listAll,
} from "firebase/storage";
import { storage } from "./config";

/**
 * Upload a single file to Firebase Storage.
 * @param {File}     file       - The file to upload
 * @param {string}   path       - Storage path e.g. "products/p1/main.jpg"
 * @param {Function} onProgress - Optional callback(percent: number)
 * @returns {Promise<string>}   - Resolves to the public download URL
 */
export const uploadFile = (file, path, onProgress = null) => {
  return new Promise((resolve, reject) => {
    const storageRef = ref(storage, path);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const percent = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        );
        if (onProgress) onProgress(percent);
      },
      (error) => reject(error),
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref);
        resolve(url);
      }
    );
  });
};

/**
 * Upload a product's main image + optional thumbnails.
 * @param {string}   productId
 * @param {File}     mainFile
 * @param {File[]}   [thumbnailFiles]
 * @param {Function} [onProgress]
 * @returns {Promise<{ mainUrl: string, thumbnailUrls: string[] }>}
 */
export const uploadProductImages = async (
  productId,
  mainFile,
  thumbnailFiles = [],
  onProgress = null
) => {
  const basePath = `products/${productId}`;

  // Upload main image
  const mainUrl = await uploadFile(
    mainFile,
    `${basePath}/main_${Date.now()}_${mainFile.name}`,
    onProgress
  );

  // Upload thumbnails in parallel
  const thumbnailUrls = await Promise.all(
    thumbnailFiles.map((f, i) =>
      uploadFile(f, `${basePath}/thumb_${i}_${Date.now()}_${f.name}`)
    )
  );

  return { mainUrl, thumbnailUrls };
};

/**
 * Upload a generic image (e.g. category banner, hero image).
 * @param {File}   file
 * @param {string} folder - e.g. "banners", "categories"
 * @returns {Promise<string>} download URL
 */
export const uploadGenericImage = (file, folder = "misc") => {
  const path = `${folder}/${Date.now()}_${file.name}`;
  return uploadFile(file, path);
};

/**
 * Delete a file from Storage by its full storage path.
 * @param {string} storagePath
 */
export const deleteFile = async (storagePath) => {
  const fileRef = ref(storage, storagePath);
  await deleteObject(fileRef);
};

/**
 * List all files under a given folder path.
 * @param {string} folderPath
 * @returns {Promise<string[]>} Array of download URLs
 */
export const listFiles = async (folderPath) => {
  const folderRef = ref(storage, folderPath);
  const result = await listAll(folderRef);
  return Promise.all(result.items.map((item) => getDownloadURL(item)));
};

/**
 * Get the public download URL for an existing storage path.
 * @param {string} storagePath
 * @returns {Promise<string>}
 */
export const getFileUrl = (storagePath) => {
  const fileRef = ref(storage, storagePath);
  return getDownloadURL(fileRef);
};
