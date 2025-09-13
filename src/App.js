import Counter from './components/Counter'
import React, { Component } from 'react'
import './App.css'
export default class App extends Component {
  // le show qui va faire apparaitre ou disparaitre le compteur
  constructor(props) {
    super(props)
    this.state = {
      show : false
    }
    // fonction pour CHANGER L'ETAT DE SHOW
   }
   handleShow = () => {
    this.setState({show : !this.state.show})
   }
   render() {
     return (
       <div className='heading'>
        <h1  style={{color:'red',backgroundColor:'black'}} >Hello World</h1>
       {/* button pour masquer ou afficher le compteur */}
        <button onClick={this.handleShow}> 
          {/* changement du nom du boutton en fonction de si le show est true ou false  */}
          {this.state.show? "masquer" : "afficher" } </button>
       {this.state.show  && < Counter  /> }
       </div>
     )
   }
 }
 



//
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img  className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
