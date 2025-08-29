
import Mainrouts from './Routes/Mainrouts';
import Nav from './Components/Nav';
const App = () => {
  return (
    <div className='h-screen w-screen p-4 text-white bg-zinc-900'>
      <Nav />
      <Mainrouts />
    </div>
  )
}

export default App