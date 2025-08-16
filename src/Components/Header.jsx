import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';

function Header() {
  return (
      <Navbar expand="lg" className="bg-primary">
        <Container>
          <Navbar.Brand href="#" className='text-white'> <strong>BMI Calculator</strong></Navbar.Brand>
        </Container>
      </Navbar>
  )
}

export default Header
