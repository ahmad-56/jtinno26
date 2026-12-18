import { redirect } from "react-router";

// Keep previously shared registration links working.
export function loader({ request }) {
  return redirect(`/register${new URL(request.url).search}`);
}
