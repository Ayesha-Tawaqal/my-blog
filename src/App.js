

import About from "./About";
import Navbar from './Navbar'
import Home from './Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BlogDetails  from './BlogDetails';
import Create  from "./Create";
import NotFound from "./Notfound";

function App() {
  
  return (
<Router>
      <div className="App">
       <Navbar/>
 <div className="content">
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/about" element={<About/>}/>
  <Route path="/blogs/:id" element={<BlogDetails/>}/>
  <Route path="/create" element={<Create/>} />
  <Route path='*' element={<NotFound/>}/>
</Routes>
{/* 
 <h2>{title}</h2>
 <p>Liked {likes} times</p> */}
 {/* <p>{person}</p> */}
 {/* <a href={link}>Google Site</a> */}
 </div>
    </div>
</Router>
  );
}

export default App;
