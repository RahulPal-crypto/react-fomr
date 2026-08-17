function Card ({data}) {
    return (
        <>
        <div className="max-w-5xl w-125 shadow-amber-200 shadow-lg/30 m-auto border rounded-xl p-5 flex flex-col gap-3 bg-amber-50" >
            <div className="w-25 h-25 rounded-full overflow-hidden border-2 m-auto shadow-xl/30">
                <img  className="w-full h-full object-cover rounded-full" src="https://plus.unsplash.com/premium_photo-1683865776032-07bf70b0add1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXJsfGVufDB8fDB8fHww" alt="human" />
            </div>
            <div className="shadow-lg/30 p-3">
                <p className="text-xl font-medium">Full Name : {data.fullname}</p>
            </div>
             <div className="shadow-lg/30 p-2">
                <p className="text-xl font-medium">Email  : {data.email}</p>
            </div>
            <div className="shadow-lg/30 p-2">
                <p className="text-xl font-medium">Password  : {data.pwd}</p>
            </div>
            <div className="shadow-lg/30 p-2">
                <p className="text-xl font-medium">Age  : {data.age}</p>
            </div>
             <div className="shadow-lg/30 p-2">
                <p className="text-xl font-medium">Date of Birth  : {data.dob}</p>
            </div>
             <div className="shadow-lg/30 p-2">
                <p className="text-xl font-medium">Preferred Interview Time  : {data.time}</p>
            </div>
              <div className="shadow-lg/30 p-2"> 
                <p className="text-xl font-medium">Gender  : {data.gender}</p>
            </div>
              <div className="shadow-lg/30 p-2">
                <p className="text-xl font-medium">Select Course : {data.course}</p>
            </div>
              <div className="shadow-lg/30 p-2">
                <p className="text-xl font-medium"> Address : {data.address}</p>
            </div>
             <div className="shadow-lg/30 p-2">
                <p className="text-xl font-medium">Skills : {data.skills}</p>
            </div>
        </div>
        </>
    )
}
export default Card;