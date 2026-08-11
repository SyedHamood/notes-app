import Nav from '../src/comps/Nav'
import Card from '../src/comps/Card'

function Home(){
    return(
        <div className="row m-5">
            <Card title='View Notes'/>
            <Card title='Create Note'/>
        </div>
    )
}
export default Home