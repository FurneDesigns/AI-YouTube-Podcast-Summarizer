/**
 * NavServer
 *
 * Server component wrapper that loads the current user via the session
 * cookie and passes the account info into the client `<Nav />`.
 *
 * Inputs: none.
 * Outputs: <Nav> with account prop.
 *
 * Dependencies: lib/auth/current-user, Nav.
 */
import { Nav } from "./nav";
import { getCurrentUser } from "@/lib/auth/current-user";

export async function NavServer() {
  const user = await getCurrentUser();
  return (
    <Nav
      account={user ? { name: user.name, email: user.email } : null}
    />
  );
}
