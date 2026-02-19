import Hero from "@/components/Hero";
import Herramientas from "@/components/Herramientas";
import Trayectoria from "@/components/Trayectoria";
import LocationMap from '@/components/LocationMap';

export default function Home() {
  return (
    <>
      <Hero />
      <Herramientas />
      <Trayectoria />
      <LocationMap />
    </>
  );
}
