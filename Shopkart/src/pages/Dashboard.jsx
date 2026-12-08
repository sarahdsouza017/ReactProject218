import React from 'react'
import Dashboard from './pages/Dashboard';
import Footer from './pages/Footer';
import Header from './pages/Header';
import Product from './pages/Product';
import Profile from './Profile'
function Dashboard(props) {
  return (
    <div>
      const name="Sarah";
  const username="Admin";
  const products=["Laptop","Mobile","Mouse","Keyboard"]
  const isLoggedin=true;
  const user="Admin";

  return(
    <div>
      <Navbar/>
      <Header/>
      <h1>Hello world</h1>
      <h2>Hello {name}</h2>
      <Footer/>
    <Product name="Laptop" price={45000}/>
    <Product name="Mobile" price={50000}/>
    <Dashboard username={username}/>
    {products.map((item,index)=>(
      <h3 key={index}>{index}-{item}</h3>
    ))};

    {isLoggedin && <h3>Welcome user</h3>}
    <h2>Welcome {user || "Guest"}</h2>

    </div>
  )

      <Profile username={props.username}/>
    </div>
  )
}

export default Dashboard