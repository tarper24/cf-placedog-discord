/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {
	async fetch(request, env, ctx) {
		let url = new URL(request.url);
		let imageId = url.pathname.slice(1).split(".")[0];
		let image = await (await fetch(`https://placedog.net/1000?id=${imageId}`)).blob();
		return new Response(image, {
			headers: { "Content-Type": "image/jpeg" },
		});
	},
};
