import { apiRequest } from 'lib/api/client';

describe('apiRequest edge branches', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('handles non-json responses', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'text/plain' },
      json: async () => {
        throw new Error('no json');
      },
    }) as jest.Mock;

    const payload = await apiRequest('https://api.example.com/', 'ping');
    expect(payload).toBeNull();
  });

  it('handles json parse failure on error responses', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 500,
      headers: { get: () => 'application/json' },
      json: async () => {
        throw new Error('bad json');
      },
    }) as jest.Mock;

    await expect(
      apiRequest('https://api.example.com/', 'boom')
    ).rejects.toMatchObject({ status: 500, body: null });
  });
});
