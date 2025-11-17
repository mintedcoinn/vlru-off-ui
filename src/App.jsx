import MainBody from './components/MainBody'
import Footer from './components/Footer'
import Header from './components/Header'


function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <div className="container mx-auto px-4 flex-grow flex flex-col">
            <Header />
            <MainBody/>
            <Footer/>
            </div>
        </div>
    )
}

export default App


