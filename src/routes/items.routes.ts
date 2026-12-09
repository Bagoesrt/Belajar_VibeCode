import { Elysia, t } from "elysia";
import {
  createItem,
  deleteItem,
  getItemById,
  listItems,
  updateItem,
} from "../services/items.service.ts";

const idParamSchema = t.Object({
  id: t.String({ pattern: "^[1-9][0-9]*$" }),
});

export const itemsRoutes = new Elysia({
  name: "items-routes",
  prefix: "/items",
})
  .get("/", async () => {
    const data = await listItems();
    return { data };
  })
  .get(
    "/:id",
    async ({ params, set }) => {
      const item = await getItemById(Number(params.id));
      if (!item) {
        set.status = 404;
        return { error: "Item not found" };
      }
      return { data: item };
    },
    { params: idParamSchema }
  )
  .post(
    "/",
    async ({ body, set }) => {
      const item = await createItem(body);
      set.status = 201;
      return { data: item };
    },
    {
      body: t.Object({
        name: t.String({ minLength: 1, maxLength: 120 }),
        description: t.Optional(t.Nullable(t.String())),
      }),
    }
  )
  .patch(
    "/:id",
    async ({ params, body, set }) => {
      const updated = await updateItem(Number(params.id), body);
      if (!updated) {
        set.status = 404;
        return { error: "Item not found" };
      }
      return { data: updated };
    },
    {
      params: idParamSchema,
      body: t.Object({
        name: t.Optional(t.String({ minLength: 1, maxLength: 120 })),
        description: t.Optional(t.Nullable(t.String())),
      }),
    }
  )
  .delete(
    "/:id",
    async ({ params, set }) => {
      const deleted = await deleteItem(Number(params.id));
      if (!deleted) {
        set.status = 404;
        return { error: "Item not found" };
      }
      return { message: "Item deleted" };
    },
    { params: idParamSchema }
  );
