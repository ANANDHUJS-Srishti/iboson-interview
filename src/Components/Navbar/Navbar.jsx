import "../Navbar/Navbar.css"

function Navbar() {
  return (
    <div >
     <div className="container">
         <div className='navbar'>
        <h3 className='nav-head'>TechStore</h3>
        <div>
            <input type='text' className="form-control" placeholder='search products...'/>
        </div>
      </div>
     </div>
      <hr></hr>
    </div>
  )
}

export default Navbar
