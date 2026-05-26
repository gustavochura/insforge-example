import { Form, useActionData, useNavigation } from "react-router";
import { insforge } from "~/lib/insforge";
import type { Route } from "./+types/sports";

interface Sport {
  id: number;
  name: string;
}

export function meta() {
  return [{ title: "Sports" }];
}

export async function loader() {
  const { data, error } = await insforge.database.from("sports").select();
  if (error) throw new Error("Failed to fetch sports");
  return { sports: (data as Sport[]) ?? [] };
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const name = (formData.get("name") as string | null)?.trim() ?? "";

  if (!name) {
    return { error: "Name is required." };
  }
  if (name.length < 2) {
    return { error: "Name must be at least 2 characters." };
  }
  if (name.length > 50) {
    return { error: "Name must be 50 characters or less." };
  }

  const { data: existing } = await insforge.database
    .from("sports")
    .select()
    .ilike("name", name);

  if (existing && existing.length > 0) {
    return { error: "That sport already exists." };
  }

  const { error } = await insforge.database
    .from("sports")
    .insert([{ name }]);

  if (error) {
    return { error: "Failed to save sport. Please try again." };
  }

  return { error: null };
}

export default function Sports({ loaderData }: Route.ComponentProps) {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const submitting = navigation.state === "submitting";

  return (
    <main className="max-w-md mx-auto mt-16 px-4">
      <h1 className="text-2xl font-bold mb-6">Sports</h1>

      <Form method="post" className="mb-8">
        <label className="block text-sm font-medium mb-1" htmlFor="sport-name">
          Add a sport
        </label>
        <div className="flex gap-2">
          <input
            id="sport-name"
            name="name"
            type="text"
            placeholder="e.g. volleyball"
            className="flex-1 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={submitting}
          />
          <button
            type="submit"
            disabled={submitting}
            className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? "Saving…" : "Add"}
          </button>
        </div>
        {actionData?.error && (
          <p className="text-red-600 text-sm mt-1">{actionData.error}</p>
        )}
      </Form>

      {loaderData.sports.length === 0 ? (
        <p className="text-sm text-gray-500">No sports yet.</p>
      ) : (
        <ul className="divide-y border rounded">
          {loaderData.sports.map((sport) => (
            <li key={sport.id} className="px-4 py-3 text-sm capitalize">
              {sport.name}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
