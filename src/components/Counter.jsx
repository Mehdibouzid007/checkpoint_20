// 
// Person.jsx
import React, { Component } from 'react';

class Person extends Component {
  constructor(props) {
    super(props);
    // initial state
    this.state = {
      person: {
        fullName: "John Doe",
        bio: "A software developer who loves to build things.",
        imgSrc: "https://c8.alamy.com/comp/2E3J46M/remote-work-handsome-black-freelancer-guy-working-on-laptop-at-home-office-2E3J46M.jpg",
        profession: "Frontend Developer"
      },
      shows: true
    };
  }
 componentDidMount() {
    // Lorsque le composant est monté, on démarre un intervalle
    this.intervalId = setInterval(() => {
      this.setState(prevState => ({
        secondsSinceMount: prevState.secondsSinceMount + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Nettoyage : on arrête l'intervalle 
    clearInterval(this.intervalId);
  }
    
  toggleShows() {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  }


  render() {
    const { person, shows } = this.state;
    return (
      <div >
       {/* use of state in class component */}

        { shows && (
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <h2>{ person.fullName }</h2>
            <img
              src={person.imgSrc}
              alt={person.fullName}
             
            />
            <h4>{ person.profession }</h4>
            <p>{ person.bio }</p>
          </div>
        ) }

      </div>
    );
  }
}

export default Person;













// export default class Counter extends Component {
//   constructor(props) {
//     super(props)    
//     this.state = {count: 0}
//   }
//   fonctionIncrement = () => {
//     this.setState({count: this.state.count + 1})  
//   }
//   fonctionDecrement = () => {
//     this.setState({count: this.state.count > 0 ? this.state.count - 1 : 0})
//   }
// componentDidMount() = > {
//   render() {
//     return (
//       <div>
//         <h1>Counter Component</h1>
//         <button onClick={this.fonctionIncrement}> incrementattion </button>
//         <p> { this.state.count}  </p>
//         <button onClick={this.fonctionDecrement} >decrement</button>
//       </div>
//     )
//   }
// }
