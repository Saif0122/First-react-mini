import Header from "./components/header";
import Home from "./components/Home";
import Cards from "./components/card";
import Footer from "./components/footer";
// import About from "./components/About";
// import Services from "./components/Services";
// import Contact from "./components/Contact";



function App() {
  const navItems = [
    {name: "Home", link: "#Home"},
    {name: "About", link: "#"},
    {name: "Post", link: "#link-tothis"},
    {name: "Contact", link: "#"},
  ]

  return (
    <>
    <Header title={"MY Site"} navItems={navItems}/>

    <Home
    title={"Welcome to My Site"}
    description={"This is my first simple React mini project that demonstrating component-based architecture and styling."}    
    />

    {/* <About
    title = {"About"}
    description = {'dsfsdjfjlkdsjfldsifjisfhoifhihfieeieif'}
    /> */}


    {/* Cards Section start here */}
    <div id="link-tothis" className="wholecard">
      <h1 className="projectheading">POST'S </h1>
      <p className="propara">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, sequi!</p>
      <div className="container">
        <Cards image={"https://plus.unsplash.com/premium_photo-1712175879037-86f0007dc7dd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Z2xvYmV8ZW58MHx8MHx8fDA%3D"} 
        title="Globe"
        description="Lorem ipsum dolor sit amet consectetur adipisicing elit."      
        />
        <Cards image={"https://images.unsplash.com/photo-1480497490787-505ec076689f?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} 
        title={"Mountain"}
        description={"Lorem ipsum dolor sit amet consectetur adipisicing elit."}
        />
        <Cards image={"https://plus.unsplash.com/premium_photo-1664300792059-863ccfe55932?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9yZXN0fGVufDB8fDB8fHww"} 
        title={"Forest"}
        description={"Lorem ipsum dolor sit amet consectetur adipisicing elit."}
        />
        <Cards image={"https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGVzZXJ0fGVufDB8fDB8fHww"} 
        title={"Desert"}
        description={"Lorem ipsum dolor sit amet consectetur adipisicing elit."}        
        />
        <Cards image={"https://plus.unsplash.com/premium_photo-1666286163385-abe05f0326c4?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8b2NlYW58ZW58MHx8MHx8fDA%3D"}
        title={"Ocean"}
        description={"Lorem ipsum dolor sit amet consectetur adipisicing elit."}
        />
        <Cards image={"https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2l0eXxlbnwwfHwwfHx8MA%3D%3D"}
        title={"City"}
        description={"Lorem ipsum dolor sit amet consectetur adipisicing elit."}
        />
        <Cards image={"https://plus.unsplash.com/premium_photo-1661962862470-a03bcc2fb415?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dmlsbGFnZXxlbnwwfHwwfHx8MA%3D%3D"}
        title={"Village"}
        description={"Lorem ipsum dolor sit amet consectetur adipisicing elit."}
        />
        <Cards image={"https://images.unsplash.com/photo-1506355683710-bd071c0a5828?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cml2ZXJ8ZW58MHx8MHx8fDA%3D"}
        title={"River"}
        description={"Lorem ipsum dolor sit amet consectetur adipisicing elit."}
        />
      </div>
    </div>
    {/* card section ends here */}

    {/* <Services/>

    <Contact/> */}
    <Footer />
    </>
  )
}

export default App;
