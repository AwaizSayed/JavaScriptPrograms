// import React from 'react';
import './App.css';
import React, { useEffect, useRef, useState } from 'react';

function Form() 
{
  const [name, setName] = useState('');
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');

  const handleChange = (e) => {
    setName(e.target.value);
  };
  const handleChange1 = (e) => {
    setName1(e.target.value);
  };
  const handleChange2 = (e) => {
    setName2(e.target.value);
  };
  const [isVisible, setIsVisible] = useState(true);

  let reset = ()=>{
    document.getElementById('uname').value = '';
    document.getElementById('uage').value = '';
    document.getElementById('uemail').value = '';
  }

  //---------------------------------------------------------Tasks Operations----------------------------------------------------------

  let addTask = () => {
    let inpValue = document.getElementById('inputTask').value;

    // Create a new task element
    let taskElement = document.createElement('p');
    taskElement.id = inpValue;

    // Create the "Completed" button
    let buttonElement = document.createElement('button');
    buttonElement.textContent = 'Completed';
    buttonElement.id = inpValue;
    
    // Set the onClick event handler
    buttonElement.onclick = function() {
      btnCompleted(inpValue);
    };

    // Append the button and the task text to the task element
    taskElement.appendChild(buttonElement);
    taskElement.appendChild(document.createTextNode(' ' + inpValue));

    // Append the task element to the rTasks container
    document.getElementById('rTasks').appendChild(taskElement);
  }

  let btnCompleted = (id) =>{
    // Move the task to the completed section
    let completedTaskElement = document.createElement('p');
    completedTaskElement.id = id;
    completedTaskElement.textContent = id;

    document.getElementById('cTasks').appendChild(completedTaskElement);
    document.getElementById(id).remove(); 
  }


  const RefEle = useRef('visible')

  let completedTasksVisibility = () =>{

    switch(RefEle.current)
    {
      case 'visible':
      {
        document.getElementById('cTasks').style.display = "none";
        document.getElementById('hideCT').innerText = "Unhide Completed Tasks";
        RefEle.current = 'hidden';
        break;
      }
      case 'hidden':
      {
        document.getElementById('cTasks').style.display = "block";
        document.getElementById('hideCT').innerText = "Hide Completed Tasks"
        RefEle.current = 'visible';
        break;
      }
      default:
      {
        console.log('An Error occurred');
      }
    }

  }

  let resetTasks = () =>{
    document.getElementById('rTasks').innerHTML = "";
    document.getElementById('cTasks').innerHTML = "";
  }

  //-----------------------------------------------------------------------------------------------------------------------------------

  //---------------------------------------------------------Profile Management----------------------------------------------------------


  const [profileName, setProfileName] = useState('');
  const [profileAge, setProfileAge] = useState('');
  const [profileEmail, setProfileEmail] = useState('');
  const [updateid, setUpdateid] = useState('');
  const [profileArr,setProfileArr] = useState([]);
  // let profileArr = [];
  let profileObj = {};
  const [iterator,setIterator] = useState(0);


  let addProfile = () => {
    profileObj['id'] = (iterator+1);
    profileObj['profileName'] = profileName;
    profileObj['profileAge'] = profileAge;
    profileObj['profileEmail'] = profileEmail;
    profileArr.push(profileObj)
    
    setIterator((iterator+1));
    setProfileName('');
    setProfileAge('');
    setProfileEmail('');

    
    console.log("Data added successfully")
    setUpdateid('');

  }

  let updateProfile =() =>{
    let uppid = updateid;
    
    if(uppid > iterator)
    {
      console.log('no such id exists');
    }

    // function checkid(item)
    // {
    //   return(uppid == item.id);
    // }
    
    let updValidate = profileArr.filter(items=>(uppid == items.id));

    if(!updValidate)
    {
      console.log('no such id exists');
    }

    uppid--;

    let verify = 0;
    if(profileName != '')
    {
      profileArr[uppid].profileName = profileName;
      verify = 1;
    }
    if(profileAge != '')
    {
      profileArr[uppid].profileAge = profileAge;
      verify = 1;
    }
    if(profileEmail != '')
    {
      profileArr[uppid].profileEmail = profileEmail;
      verify = 1;
    }
    
    setUpdateid('');
    let passMessage = (verify == 1) ? console.log('data updated Successfully'):console.log();

  }


  const handleProfileNameChange = (e) => {
    setProfileName(e.target.value);
  };
  const handleProfileAgeChange1 = (e) => {
    setProfileAge(e.target.value);
  };
  const handleProfileEmailChange2 = (e) => {
    setProfileEmail(e.target.value);
  };
  const handleUpdateid = (e)=>{
    setUpdateid(e.target.value);
  }   
  

  //-----------------------------------------------------------------------------------------------------------------------------------


  return(
  <div>
    { isVisible && 
      <form id='app-form'>
        <h1 className='Form-header'>User Profile Editor</h1>
      
        <div>
          <p className='Form-p'>Name: <input type='text' onChange={handleChange} value={name} id='uname' placeholder='Awaiz Sayed'></input></p>
        </div>
      
        <div>
          <p className='Form-p'>Age: <input type='text' onChange={handleChange1} value={name1} id='uage' placeholder='20'></input></p>
        </div>
      
        <div>
          <p className='Form-p'>Email: <input type='text' onChange={handleChange2} value={name2} id='uemail' placeholder='awaiz.sayed@somaiya.edu'></input></p>
        </div>

        <div>
          <button onClick = {reset} >Reset Fields</button>
        </div>
        <br></br>
        <hr></hr>
        <br></br>

      </form>
    }

    <div>
      <button onClick={() => setIsVisible(!isVisible)}> {isVisible ? 'Hide Form' : 'Show Form'}</button>
    </div>

    <div>
          <p>{name}</p>
          <p>{name1}</p>
          <p>{name2}</p>
    </div>

    <br></br>
    <hr></hr>
    <hr></hr>
    {/* <br></br> */}

    <div>
      <h1 className='Form-header'>Task Manager</h1>
      <p className='Form-p'> Add Task: <input type="text" placeholder='Mern 3rd Assignment' id='inputTask'></input> <button onClick={addTask}>Add Task</button></p>
    </div>

    <h3>Remaining Tasks</h3>  
    <div className='listDiv' id='rTasks' >
      
    </div>

    <br></br>

    <h3>Completed Tasks</h3>
    <div className='listDiv'>
      <div id='cTasks' >

      </div>
    </div>
    <button id='hideCT' onClick={()=>completedTasksVisibility()}>Hide Completed Tasks</button>
    <br></br>
    <button onClick={resetTasks}>Reset Todo Tasks</button>


    <div>

      <center><h1>User Profile Manager</h1></center>

      <div>

      <div>
          <p className='Form-p'>id: <input type='text' onChange={handleUpdateid} value={updateid} placeholder='Enter your id to update' ></input></p>
        </div>

      <div>
          <p className='Form-p'>Name: <input type='text' onChange={handleProfileNameChange} value={profileName}  placeholder='Awaiz Sayed' ></input></p>
        </div>
      
        <div>
          <p className='Form-p'>Age: <input type='text' onChange={handleProfileAgeChange1} value={profileAge} placeholder='20'></input></p>
        </div>
      
        <div>
          <p className='Form-p'>Email: <input type='text' onChange={handleProfileEmailChange2} value={profileEmail} placeholder='awaiz.sayed@somaiya.edu'></input></p>
        </div>
        <button onClick={addProfile}>Submit</button>
        <button onClick={updateProfile}>update</button>
      </div>

      <div>
        {profileArr.map(items=>(<p>id: {items.id}, Name: {items.profileName}, Age: {items.profileAge}, Email: {items.profileEmail}</p>))}        
      </div>

    </div>


  </div>


  );

 }
 export default Form;