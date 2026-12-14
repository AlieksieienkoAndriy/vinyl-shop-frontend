import { ReleaseCard, type Release } from "@/entities/release";
import { Layout } from "./layout/Layout";
import { Button } from "@/shared/ui";
import styles from "./App.module.css";

const releases: Release[] = [
  {
    id: "1",
    artist: { id: "1", name: "The Beatles" },
    title: "Abbey Road",
    releaseYear: 1969,
    price: 189900,
    stock: 8,
    tracklist: [],
    coverUrl: "/covers/abbey-road.jpg",
  },
  {
    id: "6",
    artist: { id: "3", name: "David Bowie" },
    title: "The Rise and Fall of Ziggy Stardust and the Spiders from Mars",
    releaseYear: 1972,
    price: 209900,
    stock: 7,
    tracklist: [],
    coverUrl: "/covers/ziggy-stardust.jpg",
  },
  {
    id: "3",
    artist: { id: "1", name: "The Beatles" },
    title: "Sgt. Pepper's Lonely Hearts Club Band",
    releaseYear: 1967,
    price: 199900,
    stock: 0,
    tracklist: [],
    coverUrl: "/covers/sgt-pepper.jpg",
  },
  {
    id: "13",
    artist: { id: "5", name: "King Crimson" },
    title: "Larks' Tongues in Aspic",
    releaseYear: 1973,
    price: 239900,
    stock: 1,
    tracklist: [],
    coverUrl: "/covers/larks-tongues-in-aspic.jpg",
  },
];

export function App() {
  return (
    <Layout>
      <h1>Catalog</h1>

      <div className={styles.demo}>
        {releases.map((release) => (
          <ReleaseCard
            key={release.id}
            release={release}
            action={<Button disabled={release.stock === 0}>Add to cart</Button>}
          />
        ))}
      </div>
    </Layout>
  );
}
