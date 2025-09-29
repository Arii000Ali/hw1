import Arrow from '../components/imgs/arrow_downward_24px.svg'

export default function Banner() {
  return (
    <section className="banner">
      <div className='title_container'> 
        <div className='title row'>
          <div className='line'></div> <p>A Hiking guide</p>
        </div>
        <h1>Be Prepared For The Mountains And beyond!</h1>
        <p>scroll down <img src={Arrow} alt="Arrowdown" /></p>

      </div>
      <div className='gradient'></div>
    </section>
  )
}
