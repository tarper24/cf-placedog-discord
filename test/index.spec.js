import { env, createExecutionContext, waitOnExecutionContext, SELF } from 'cloudflare:test';
import { describe, it, expect } from 'vitest';
import worker from '../src';

describe('cf-placedog-discord worker', () => {
	it('responds with image! (unit style)', async () => {
		const request = new Request('http://example.com/18.jpg');
		// Create an empty context to pass to `worker.fetch()`.
		const ctx = createExecutionContext();
		const response = await worker.fetch(request, env, ctx);
		// Wait for all `Promise`s passed to `ctx.waitUntil()` to settle before running test assertions
		await waitOnExecutionContext(ctx);
		expect(await response.blob()).toBeInstanceOf(Blob);
		expect(response.headers.get('Content-Type')).toBe('image/jpeg');
	});

	it('responds with image! (integration style)', async () => {
		const response = await SELF.fetch('http://example.com/18.jpg');
		expect(await response.blob()).toBeInstanceOf(Blob);
		expect(response.headers.get('Content-Type')).toBe('image/jpeg');
	});
});
