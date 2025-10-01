
export default function Mmain() {
  const handleLogout = ()=>{
    localStorage.removeItem('token');
    window.location.href='/login';
  }
  return (
    <div className='container py-5'>
        <nav className='d-flex justify-content-between align-items-center mb-4'>
            <h3 className='m-0'>MargatsnI</h3>
            <button className='btn btn-outline-danger' onClick={handleLogout}>Logout</button>
        </nav>
      <div className='text-center'>
        <h4>Welcome da naye!!</h4>
        <p className='text-muted'>Logged in ra venna.Annan paathukaapu irukutheyy Thunindhu sei~!.</p>
      </div>
    </div>
  )
}
