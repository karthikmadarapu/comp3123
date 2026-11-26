 import './App.css';
import {useState} from 'react';

function MemberCard(props){
  const [isOnline, setIsOnline] = useState(true);
  return(
    <div className='card'>
      <h3>{props.name}</h3>
      <p> {props.role}</p>
      <p> {isOnline?"🟢 Online" : "🔴 Offline"} </p>

      <button onClick={()=> setIsOnline(!isOnline)}>
        Toggle Status
      </button>
    </div>
  )
}







 function App(){

  return(

    <div>
      
    <MemberCard name="TIM" role="STAFF ADVOCATE" isOnline={true}/>
    <MemberCard name="SARAH" role="BUSINESS ADMINISTRATOR" isOnline={true}/>
    <MemberCard name="ARJAN" role="CONTENT CREATOR" isOnline={true}/>



    </div>

  
    


  



  );
 }

 export default App;
