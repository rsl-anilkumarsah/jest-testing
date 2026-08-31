jest.mock('fs', () => ({
  promises: {
    readFile: () => {}
  }
}));

const fs = require('fs');
const getUserData = require('../src/user.cjs');

describe('getUserData', () => {
  const userId = 1;
  const userFile = `./data/${userId}.json`;

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('successfully returns parsed user data', async () => {
    const expectedData = {
      id: userId,
      name: 'Test User'
    };

    const userJson = JSON.stringify(expectedData);

    const readFileSpy = jest.spyOn(fs.promises, 'readFile').mockResolvedValue(userJson);

    const result = await getUserData(userId);

    expect(result).toEqual(expectedData);
    expect(readFileSpy).toHaveBeenCalledWith(userFile, 'utf8');
    expect(readFileSpy).toHaveBeenCalledTimes(1);
  });

  test('throws an error when reading user file fails', async () => {
    const expectedError = new Error('File read failed');

    const readFileSpy = jest.spyOn(fs.promises, 'readFile').mockRejectedValue(expectedError);

    await expect(getUserData(userId))
      .rejects
      .toThrow('Error fetching user data');

    expect(readFileSpy).toHaveBeenCalledWith(userFile, 'utf8');
    expect(readFileSpy).toHaveBeenCalledTimes(1);
  });

  test('throws an error when parsing user data to json fails', async () => {
    const readFileSpy = jest.spyOn(fs.promises, 'readFile').mockResolvedValue('{ not: valid json');

    await expect(getUserData(userId))
      .rejects
      .toThrow('Error fetching user data');

    expect(readFileSpy).toHaveBeenCalledWith(userFile, 'utf8');
    expect(readFileSpy).toHaveBeenCalledTimes(1);
  })
});
