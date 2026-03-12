import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import Card from "./components/Card"

function App(props) {


  return (
    <>
      <Navbar />

      <main>

      </main>

      <div className="cards">
        <Card title="Card 1" description="Card 1 Description" />
        <Card title="Card 2" description="Card 2 Description" />
        <Card title="Card 3" description="Card 3 Description" />
        <Card title="Card 4" description="Card 4 Description" />
      </div>

      <Footer />
    </>
  )
}

export default App
