import './App.css'
import ProfileCard from './assets/profileCard'
import realImage from './assets/real.jpg'
import symbolImage from './assets/symbol.jpg'
import downloadImage from './assets/download.jpg'

function App() {
  const name = 'kirabo'

  return (
    <div className="min-h-screen  p-6">
      <h1 className="bg-amber-200 text-center text-3xl font-bold p-3 rounded-lg">greetings</h1>
      <p className="bg-amber-100 text-2xl text-center mt-4 p-3 rounded-lg">Hello {name}</p>

      <div className="mt-8 flex flex-wrap gap-6 justify-center">
        <ProfileCard image={realImage} name="Kirabo" role="Student" />
        <ProfileCard image={symbolImage} name="Annet" role="Designer" />
        <ProfileCard image={downloadImage} name="kiki biene" role="Developer" />
      </div>
    </div>
  )
}

export default App
