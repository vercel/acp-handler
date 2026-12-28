import { describe, expect, it } from "vitest";
import { createNextCatchAll } from "../src/next";
import { createRequest } from "../src/test";

describe("createNextCatchAll", () => {
	it("passes a cloneable request to handlers after parsing the body", async () => {
		let clonedBody = "";
		const handlers = createNextCatchAll({
			create: async (req) => {
				clonedBody = await req.clone().text();
				return Response.json({ ok: true });
			},
			update: async () => Response.json({ ok: true }),
			complete: async () => Response.json({ ok: true }),
			cancel: async () => Response.json({ ok: true }),
			get: async () => Response.json({ ok: true }),
		});
		const req = createRequest("http://test/checkout_sessions", {
			method: "POST",
			body: { items: [{ id: "prod-1", quantity: 2 }] },
		});

		const res = await handlers.POST(req as never, {
			params: Promise.resolve({ segments: [] }),
		});

		expect(res.status).toBe(200);
		expect(JSON.parse(clonedBody)).toEqual({
			items: [{ id: "prod-1", quantity: 2 }],
		});
	});
});
