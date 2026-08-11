import { Link } from "react-router-dom"
function Card(props){
    let link;
    props.title=='View Notes' ? link='/see-notes':link='/create-notes'
    return(
        <div className="col-6">
            <Link to={link} className="btn border rounded text-center cc w-100">
                <h6 className="p-5 fs-6 fs-md-5 ">{props.title}</h6>
            </Link>
        </div>
    )
}
export default Card