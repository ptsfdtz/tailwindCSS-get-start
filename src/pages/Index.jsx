import Header from '../widgets/Header'
import Hero from '../widgets/Hero'
export default function Index() {
  return (
    <div id='top' className='mx-auto max-w-6xl px-4 pb-16 sm:px-8'>
        <Header></Header>
        <main className="text-base">
          <Hero></Hero>
        </main>
    </div>
  )
}
