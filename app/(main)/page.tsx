import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import Process from "@/components/home/Process";
import Ride from "@/components/home/Ride";
import Routes from "@/components/home/Routes";
import Footer from "@/components/layout/Footer";
import NavBar from "@/components/layout/NavBar";


export default function HomePage() {
  return (
    <main>
      <NavBar />
      <Hero />
      <Process />
      <Journey />
      <Routes />
      <Ride />
      <Footer />
    </main >
  )
}
