import * as fsUtils from "src/utils/fsUtils";
import { describe, test, expect, beforeAll, afterAll } from "@jest/globals";

const mock_path = "tests/test_mocks/shared";

beforeAll(async () => {
  await fsUtils.createFolder("testFolder1", mock_path);
});

afterAll(async () => {
  await fsUtils.deleteFile("", mock_path);
  await fsUtils.createFolder("shared", "tests/test_mocks/");
});

test("fsUtils.readFiles()", async () => {
  const files = await fsUtils.readFiles(mock_path);
  expect(files).toEqual(["testFolder1"]);
});

test("fsUtils.createFolder()", async () => {
  const folder = "testFolder2";
  const isSuccess = await fsUtils.createFolder(folder, mock_path);
  expect(isSuccess).toEqual(true);
});

test("fsUtils.createFolder() + fsUtils.deleteFolder()", async () => {
  fsUtils.createFolder("testFolder3", `${mock_path}/testFolder2`);

  const isSuccess = await fsUtils.deleteFile(
    "testFolder2",
    "tests/test_mocks/shared/"
  );
  expect(isSuccess).toEqual(true);
});

test("fsUtils.createFolder() - Fail", async () => {
  const folder = "testFolder1";
  const isSuccess = await fsUtils.createFolder(folder, mock_path);

  expect(isSuccess).toEqual(false);
});
