import { describe, expect, jest } from '@jest/globals';
import fetchData from '../src/api.js';

describe('fetchData', () => {
  const url = 'https://example.com/users';

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('successfully returns parsed data', async () => {
    const expectedData = [
      { id: 1, name: 'Test name1' },
      { id: 2, name: 'Test name2' }
    ];

    const response = {
      ok: true,
      json: jest.fn().mockResolvedValue(expectedData)
    };

    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValue(response);

    const result = await fetchData(url);

    expect(result).toEqual(expectedData);
    expect(fetchSpy).toHaveBeenCalledWith(url);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(response.json).toHaveBeenCalledTimes(1);
  });

  test('returns HTTP error when response is not OK', async () => {
    const response = {
      ok: false,
      status: 404,
      json: jest.fn()
    };

    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValue(response);

    const result = await fetchData(url);

    expect(result).toBeInstanceOf(Error);
    expect(result.message).toBe('HTTP error! Status: 404');
    expect(fetchSpy).toHaveBeenCalledWith(url);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(response.json).not.toHaveBeenCalled();
  });

  test('catches and returns the error when fetch request rejects', async () => {
    const expectedError = new Error('Something went wrong!');

    const fetchSpy = jest.spyOn(global, 'fetch').mockRejectedValue(expectedError);

    const result = await fetchData(url);

    expect(result).toBe(expectedError);
    expect(fetchSpy).toHaveBeenCalledWith(url);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});
