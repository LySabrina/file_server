export default class FileExistError extends Error {
  constructor(message: string) {
    super(message);
  }
}
