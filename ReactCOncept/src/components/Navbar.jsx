import React from 'react'

export default function Navbar(props) {
  return (
    <>
    <nav className={`navbar navbar-expand-lg navbar-light bg-light ${props.mode}`}>
  <a className="navbar-brand" href="#">{props.title}</a>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>

  <div className="collapse navbar-collapse" id="navbarSupportedContent">
    <ul className="navbar-nav mr-auto">
      <li className="nav-item active ms-5">
        <a className="nav-link" href="#">Home <span className="sr-only"></span></a>
      </li>
      
      <li className="nav-item dropdown ms-5">
        <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
          Dropdown
        </a>
        <div className="dropdown-menu" aria-labelledby="navbarDropdown">
          <a className="dropdown-item" href="#">Action</a>
          <a className="dropdown-item" href="#">Another action</a>
          <div className="dropdown-divider"></div>
          <a className="dropdown-item" href="#">Something else here</a>
        </div>
      </li>
      <li className="nav-item ms-5" >
        <a className="nav-link disabled" href="#">Disabled</a>
      </li>
    </ul>
    <form className="form-inline my-2 my-lg-0 ms-5">
      <input className="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search"/>

      <button className="btn btn-outline-success my-2 my-sm-0" type="button">{props.button}</button>
    </form>

    <div className={`form-check form-switch ${props.mode ==='light'?'dark':'light'}`}>
      <input className="form-check-input" onClick={props.toggle} type="checkbox" role="switch" id="switchCheckDefault"/>
      <label className={`form-check-label ${props.mode ==='light'?'dark':'light'}`} htmlfor="switchCheckDefault">enable light mode</label>
    </div>
  </div>
</nav>
</>
  )
}



