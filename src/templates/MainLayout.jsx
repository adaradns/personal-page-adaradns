import Navbar from '../organisms/Navbar'
import Footer from '../organisms/Footer'

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
