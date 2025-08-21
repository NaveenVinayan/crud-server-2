import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import React from "react"
import axios from "axios"
import Card from 'react-bootstrap/Card';

const Home = () => {
    const [data, setData] = useState([])
    const navigate = useNavigate();
    useEffect(() => {
        axios.get('http://localhost:3000/post')
            .then(res => setData(res.data))
            .catch(err => console.log(err))
    }, [handleDelete])
    return (
        <div className="container mt-2">
            <h2 className=""><span className="fs-1">S.</span>amsaram</h2>
            <br />
            <Link to={'/create'} className="btn fs-2 btn-outline-dark align-middle px-3 pt-0 pb-1">+</Link>
            <div className="">
                {data.map((d, i) => (
                    <Card key={i} style={{ width: '18rem' }} className="my-2">
                        <Card.Title className="p-2">{d.name}</Card.Title>
                        <Card.Img variant="top" src={d.media} />
                        <Card.Body className="">
                            <Card.Text>{d.caption}</Card.Text>
                            <div>
                                <button className='text-decoration-none btn btn-sm btn-danger' onClick={e => handleDelete(d.id)}>Delete</button>
                            </div>
                        </Card.Body>
                    </Card>
                ))}
            </div>
        </div>
    )

    function handleDelete(id) {
        const confirm = window.confirm(`Would you like to Delete? ${id} `);
        if (confirm) {
            axios.delete('http://localhost:3000/post/' + id)
                .then(res => {
                    alert("Record Deleted")
                    navigate('/')
                })
        }
    }
}

export default Home
