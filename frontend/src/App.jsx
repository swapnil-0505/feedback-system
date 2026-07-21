import React, {useEffect, useState} from 'react';
import axios from 'axios';
import {Routes, Route, Link, useNavigate} from 'react-router-dom';

const API='http://localhost:8080/api';

function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const nav=useNavigate();
  const login=async(e)=>{
    e.preventDefault();
    try{
      const r=await axios.post(API+'/auth/login',{email,password});
      localStorage.setItem('user',JSON.stringify(r.data));
      nav(r.data.role==='ADMIN'?'/admin':'/feedback');
    }catch(err){alert(err.response?.data || 'Login failed');}
  };
  return <div className="card"><h2>Login</h2><form onSubmit={login}>
    <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
    <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required/>
    <button>Login</button>
  </form><p>New user? <Link to="/register">Register</Link></p></div>
}

function Register(){
  const [form,setForm]=useState({name:'',email:'',password:''}); const nav=useNavigate();
  const register=async(e)=>{
    e.preventDefault();
    try{await axios.post(API+'/auth/register',form); alert('Registration successful'); nav('/');}
    catch(err){alert(err.response?.data || 'Registration failed');}
  };
  return <div className="card"><h2>Registration</h2><form onSubmit={register}>
    <input placeholder="Name" required onChange={e=>setForm({...form,name:e.target.value})}/>
    <input placeholder="Email" type="email" required onChange={e=>setForm({...form,email:e.target.value})}/>
    <input placeholder="Password" type="password" required onChange={e=>setForm({...form,password:e.target.value})}/>
    <button>Register</button>
  </form><p>Already registered? <Link to="/">Login</Link></p></div>
}

function FeedbackPage(){
  const user=JSON.parse(localStorage.getItem('user')); const [list,setList]=useState([]);
  const [message,setMessage]=useState(''); const [rating,setRating]=useState(0); const [editId,setEditId]=useState(null);
  const load=()=>axios.get(API+'/feedback/user/'+user.id).then(r=>setList(r.data));
  useEffect(()=>{if(user)load()},[]);
  const save=async(e)=>{
    e.preventDefault();
    if(editId) await axios.put(API+'/feedback/'+editId,{message,rating});
    else await axios.post(API+'/feedback/'+user.id,{message,rating});
    setMessage('');setRating(5);setEditId(null);load();
  };
  const edit=(f)=>{setEditId(f.id);setMessage(f.message);setRating(f.rating)};
  return <div className="page"><header><h1>Customer Feedback</h1><button onClick={()=>{localStorage.clear();location.href='/'}}>Logout</button></header>
    <div className="card"><h2>{editId?'Edit Feedback':'Add Feedback'}</h2><form onSubmit={save}>
      <textarea placeholder="Write your feedback" value={message} onChange={e=>setMessage(e.target.value)} required/>
      <input type="number" min="1" max="5" value={rating} onChange={e=>setRating(e.target.value)}/>
      <button>{editId?'Update':'Submit'}</button>
    </form></div>
    <div className="card"><h2>Previously Submitted Feedback</h2>
      {list.length===0?<p>No feedback submitted.</p>:list.map(f=><div className="feedback" key={f.id}>
        <p>{f.message}</p><b>Rating: {f.rating}/5</b><button onClick={()=>edit(f)}>Edit</button>
      </div>)}
    </div>
  </div>
}

function Admin(){
  const [list,setList]=useState([]); const [edit,setEdit]=useState(null);
  const load=()=>axios.get(API+'/admin/feedback').then(r=>setList(r.data));
  useEffect(()=>{load()},[]);
  const del=async(id)=>{if(confirm('Delete feedback?')){await axios.delete(API+'/admin/feedback/'+id);load()}};
  const update=async(e)=>{e.preventDefault();await axios.put(API+'/admin/feedback/'+edit.id,edit);setEdit(null);load()};
  return <div className="page"><header><h1>Admin Dashboard</h1><button onClick={()=>{localStorage.clear();location.href='/'}}>Logout</button></header>
    <div className="card"><h2>All Feedback</h2>
      {list.map(f=><div className="feedback" key={f.id}>
        <p><b>{f.user?.name}</b> ({f.user?.email})</p><p>{f.message}</p><b>Rating: {f.rating}/5</b>
        <button onClick={()=>setEdit({...f})}>Edit</button><button onClick={()=>del(f.id)}>Delete</button>
      </div>)}
    </div>
    {edit&&<div className="card"><h2>Edit Feedback</h2><form onSubmit={update}>
      <textarea value={edit.message} onChange={e=>setEdit({...edit,message:e.target.value})}/>
      <input type="number" min="1" max="5" value={edit.rating} onChange={e=>setEdit({...edit,rating:e.target.value})}/>
      <button>Update</button><button type="button" onClick={()=>setEdit(null)}>Cancel</button>
    </form></div>}
  </div>
}

export default function App(){
  return <Routes>
    <Route path="/" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/feedback" element={<FeedbackPage/>}/>
    <Route path="/admin" element={<Admin/>}/>
  </Routes>
}
