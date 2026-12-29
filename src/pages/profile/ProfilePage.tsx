import { useAuth } from "@/features/auth";
import { Button } from "@/shared/ui";
import { OrderHistory } from "./OrderHistory";

export function ProfilePage() {
  const { user, logout } = useAuth();

  // RequireAuth guarantees a user, but TypeScript does not know it:
  // narrow the type honestly instead of casting
  if (user === null) return null;

  return (
    <>
      <h1>Profile</h1>
      <p>{user.name}</p>
      <p>{user.email}</p>
      <Button variant="secondary" onClick={logout}>
        Log out
      </Button>
      <h2>Your orders</h2>
      <OrderHistory userId={user.id} />
    </>
  );
}
