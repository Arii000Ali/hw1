import './app.css'
import Banner from './components/Banner'
import Essentials from './components/Essentials'
import Footer from './components/Footer'
import Header from './components/Header'
import Started from './components/Started'
import Where from './components/Where'
export default function App() {
    return (
        <div>
            <Header />
            <Banner />
            <Started />
            <Essentials />
            <Where />
            <Footer />

        </div>
    )
}

