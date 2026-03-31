import Navbar from '../Components/Navbar'
import Header from '../Components/Header'

const Home = () => {
  return (
  <div className='flex flex-col items-center justify-start min-h-screen bg-[url("/bg_img.png")] bg-cover bg-center'>
  {/* Navbar */}
  <Navbar />

  {/* Hero Section */}
  <main className="flex flex-col items-center justify-center w-full flex-1 px-4 md:px-8">
    <Header />
  </main>
</div>
  )
}

export default Home
