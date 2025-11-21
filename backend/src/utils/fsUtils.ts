/**
 * @summary Utility File that has functions that purpose is to perform CRUD operations on files and folders.
 */

import { readdir, mkdir, rm } from "node:fs/promises";

export async function uploadFile() {}

/**
 *
 * @param folderName foldername
 * @param path path to where to create that folder
 * @returns {Promise<boolean>} boolean to determine if successfully created that folder
 */
export async function createFolder(
  folderName: string,
  path: string
): Promise<boolean> {
  try {
    await mkdir(`${path}/${folderName}`);
    return true;
  } catch (error) {
    console.error(error);
  }
  return false;
}

/**
 *
 * @param file The file or folder to delete. In UNIX, everything is called a file
 * @param path the path where to delete the file
 * @returns {Promise<boolean>} boolean to determine if it successful deleted the file
 */
export async function deleteFile(file: string, path: string): Promise<boolean> {
  try {
    await rm(`${path}/${file}`, { recursive: true });
    return true;
  } catch (error) {
    console.error(error);
  }
  return false;
}

/**
 *
 * @param path The path to read files
 * @returns
 */
export async function readFiles(path: string) {
  try {
    const files = await readdir(path);

    for (const file of files) {
      console.log(file);
    }
    return files;
  } catch (error) {
    console.error(error);
  }
}
