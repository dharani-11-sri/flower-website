import logo from './logo.svg';

import Header from './component/Header';
import Home from './pages/Home';
import Flower from './pages/Flower';
import Footer from './component/Footer';
import First from './pages/First';
import second from './pages/Second';
import Third from './pages/Third';
import Fourth from './pages/Fourth'
import Upload from './pages/Upload';
import Update from './pages/Update';


import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Second from './pages/Second';
import Counter from './pages/Counter';
//  import Refeedback from './pages/Refeedback';
// import FeedBack from './pages/FeedBack';
import Address from './pages/Address';
import Readdess from './pages/Readdess';



import CartPage from './pages/CartPage';
import Edit from './pages/Edit';
import Editing from './pages/Editing';
import Single from './pages/Single';
import Singlecurde from './pages/Singlecurde';
import Register from './pages/Register';
import  Login  from './pages/Login';
import ValidateForm from './pages/Validation';
function App() {
  return (
    <div className="App">
   
    <BrowserRouter>
     <Header/>
     <Routes>
     <Route path="/"element={<Home/>}/>
     <Route path="/First"element={<First/>}/>
     
     <Route path="/Second"element={<Second/>}/>
      <Route path="/Third"element={<Third/>}/>
     <Route path="/Home"element={<Home/>}/>
     <Route path="/Fourth"element={<Fourth/>}/>
     <Route path='/co' element={<Counter/>}/>
     <Route path='/Cartpage' element={<CartPage/>}/>
     <Route path='/form' element={<Upload/>}/>
     <Route path='/up' element={<Update/>}/>
     {/* <Route path='/feed' element={<FeedBack/>}/> */}
     {/* <Route path='/BA' element={<Refeedback/>}/>  */}
     <Route path='/getadd' element={<Address/>}/>
     <Route path='re' element={<Readdess/>}/>
     <Route path='/editfirst/:id' element={<Edit/>}/>
     <Route path='/editsecond/:id' element={<Editing/>}/>
     {/* <Route path='/Singlecrude' element={<Single/>}/>
     <Route path='/Curde' element={<Singlecurde/>}/> */}
     <Route path='/Auth' element={<Register/>}/>
     <Route path='/login' element={<Login/>}/>
     <Route path='/ValidateForm' element={<ValidateForm/>}/>
     </Routes>
      <Footer/> 
      </BrowserRouter>
      

      </div>
    
  );
}

export default App;