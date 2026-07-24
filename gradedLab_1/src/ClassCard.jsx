export default function ClassCard({name,trainer,slots}){
    return(
        <div>
            <h3>{name}</h3>
            <p>Trainer:{trainer}</p>
            <p>slots available:{slots}</p>

            {slots > 0 ? <button onClick={() => onBook(name)}>Book</button> : <p>Fully Booked</p>}
        </div>



        

    
    
    )
}