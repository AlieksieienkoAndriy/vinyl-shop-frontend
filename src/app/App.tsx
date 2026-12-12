import { Badge, Button } from "@/shared/ui";
import { Layout } from "./layout/Layout";

export function App() {
  return (
    <Layout>
      <h1>Catalog</h1>
      <p>
        <Button>Click me</Button>
      </p>
      <p>
        <Button disabled>Click me</Button>
      </p>
      <p>
        <Button variant="secondary">Click me</Button>
      </p>
      <p>
        <Button variant="secondary" disabled>
          Click me
        </Button>
      </p>
      <p>
        <Button onClick={() => console.log("Button clicked!")}>onClick</Button>
      </p>
      <p>
        <Badge variant="neutral">Neutral</Badge>
      </p>
      <p>
        <Badge variant="danger">Danger</Badge>
      </p>
      <p>Releases will appear here.</p>
    </Layout>
  );
}
