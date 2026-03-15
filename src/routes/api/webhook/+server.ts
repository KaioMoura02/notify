import { json, RequestHandler } from '@sveltejs/kit';

const listeners = new Set<(data: string) => void>();

export const GET: RequestHandler = () => {
	let send: (data: string) => void;

	const stream = new ReadableStream({
		start(controller) {
			send = (data: string) => {
				try {
					controller.enqueue(`data: ${data}\n\n`);
				} catch {
					listeners.delete(send);
				}
			};

			listeners.add(send);
		},

		cancel() {
			listeners.delete(send);
		}
	});

	return new Response(stream, {
		headers: {
			'Content-Type': 'text/event-stream',
			'Cache-Control': 'no-cache',
			Connection: 'keep-alive'
		}
	});
};

export const POST: RequestHandler = async ({ request }) => {
	const body = await request.json();
	const message = body.message ?? 'Nova notificação';

	listeners.forEach((send) => send(JSON.stringify({ message })));

	return json({ ok: true });
};
