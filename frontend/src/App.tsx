import MyDP from "./assets/my_dp.jpeg"

function App() {
  return (
    <div>
      <section className="h-[5dvh] w-full"></section>
      <header className="flex flex-col justify-center items-center h-[95dvh] w-full">
        <section className="flex justify-center items-center h-fit w-fit">
          <img src={MyDP} alt="My Photo" className="w-20 h-20 rounded-full" />
          <div className="h-fit w-fit">
            <h1 className="font-google font-semi-bold">Mirza Abdur Rahman</h1>
          </div>
        </section>
      </header>
    </div>
  )
}

export default App
