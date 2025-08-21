import axios from "axios";
import { Button, Form, InputGroup, Modal } from "react-bootstrap";
import React, { useState } from "react"
import { useNavigate } from "react-router";




const Create = () => {
  const [inputData, setInputData] = useState({
    name: '',
    media: '',
    caption: '',
  })
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    axios.post('http://localhost:3000/post', inputData)
      .then(res => {
        alert("Data Posted Succesfully!")
        navigate('/')
      })
  }
  return (
    <div
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >
      <Modal.Dialog  >
        <Modal.Header>
          <Modal.Title>New Post</Modal.Title>
        </Modal.Header>

        <Modal.Body>

          <InputGroup className="mb-3">
            <InputGroup.Text id="inputGroup-sizing-default">
              Name
            </InputGroup.Text>
            <Form.Control
              aria-label="Default"
              aria-describedby="inputGroup-sizing-default"
              name='name'
              autoComplete="off"
              onChange={e => setInputData({...inputData, name: e.target.value})}
            />
          </InputGroup>

          <InputGroup className="mb-3">
            <InputGroup.Text id="inputGroup-sizing-default">
              Media link
            </InputGroup.Text>
            <Form.Control
              aria-label="Default"
              aria-describedby="inputGroup-sizing-default"
              name='media'
              onChange={e => setInputData({...inputData, media: e.target.value})}
            />
          </InputGroup>

          <InputGroup className="mb-3">
            <InputGroup.Text id="inputGroup-sizing-default">
              Caption
            </InputGroup.Text>
            <Form.Control
              aria-label='Default'
              aria-describedby="inputGroup-sizing-default"
              name="caption" 
              onChange={e => setInputData({...inputData, caption: e.target.value})}
            />
          </InputGroup>

        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => { navigate('/') }}>Close</Button>
          <Button variant="primary" type="submit" onClick={handleSubmit}>Save changes</Button>
        </Modal.Footer>
      </Modal.Dialog>
    </div>
  )
}

export default Create
