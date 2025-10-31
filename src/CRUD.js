import React, { useState, useEffect, Fragment } from "react";
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CRUD = () => {

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [isActive, setIsActive] = useState(false);

    const [editID, setEditId] = useState('');
    const [editName, setEditName] = useState('');
    const [editAge, setEditAge] = useState('');
    const [editIsActive, setEditIsActive] = useState(false);

    //array 
    const empData = [
        {
            id: 1,
            name: "Ashiya",
            age: 23,
            isActive: 0
        }
    ]

    const [data, setData] = useState([]);

    useEffect(() => {
        // setData(empData);
        getData();
    }, [])

    const getData = () => {
        axios.get('https://localhost:7168/api/Employee/GetAllEmployeesLinq')
            .then((result) => {
                setData(result.data)
            }).catch((error) => {
                console.log(error)
            })
    }

    const handleEdit = (id) => {
        // alert(id);
        handleShow();
        axios.get('https://localhost:7168/api/Employee/GetEmployeeByIdLinq/' + id)
            .then((result) => {
                setEditName(result.data.name);
                setEditAge(result.data.age);
                setEditIsActive(result.data.isActive);
                setEditId(id);
            })
            .catch((error) => {
                console.log(error)
            })
    }

    const handleDelete = (id) => {
        if (window.confirm("Are you sure to delete this employee") == true) {
            // alert(id);
            axios.delete('https://localhost:7168/api/Employee/DeleteEmployeeLinq/' + id)
                .then((result) => {
                    if (result.status === 200) {
                        toast.success('Successfully deleted Employee');
                        getData();
                    }
                }).catch((error) => {
                    toast.error(error)
                })
        }
    }

    const handleUpdate = () => {
        const url = 'https://localhost:7168/api/Employee/UpdateEmployeeLinq/'+editID;
        const data = {
            "id" : editID,
            "name": editName,
            "age": editAge,
            "isActive": editIsActive === 1 ? true : false
        };

         axios.put(url, data)
            .then((result) => {
                handleClose();
                getData();
                clear();
                toast.success('Successfully Employee data updated');
            }).catch((error) => {
                toast.error('Error saving employee');
                console.log(error);
            })
    }

    const handleSave = () => {
        const url = 'https://localhost:7168/api/Employee/AddEmployeeORM';
        const data = {
            "name": name,
            "age": age,
            // isActive: isActive
            "isActive": isActive === 1 ? true : false
        }

        axios.post(url, data)
            .then((result) => {
                getData();
                clear();
                toast.success('Successfully Employee data saved');
            }).catch((error) => {
                toast.error('Error saving employee');
                console.log(error);
            })
    }

    const clear = () => {
        setName('');
        setAge('');
        // setIsActive(0);
        setIsActive(false);
        setEditName('');
        setEditAge('');
        // setEditIsActive(0);
        setEditIsActive(false);
        setEditId('');
    }

    const handleActiveChange = (e) => {
        if (e.target.checked) {
            setIsActive(1);
        }
        else {
            setIsActive(0);
        }
    }

    const handleEditActiveChange = (e) => {
        if (e.target.checked) {
            setEditIsActive(1);
        }
        else {
            setEditIsActive(0);
        }

    }

    return (
        <Fragment>
            <ToastContainer />
            <Container>
                <Row>
                    <Col>
                        <input type="text" className="form-control" placeholder="Enter Name"
                            value={name} onChange={(e) => setName(e.target.value)}
                        />
                    </Col>
                    <Col>
                        <input type="text" className="form-control" placeholder="Enter Age"
                            value={age} onChange={(e) => setAge(e.target.value)}
                        />
                    </Col>
                    <Col>
                        <input type="checkbox"
                            // checked={isActive === 1 ? true : false}
                            checked={isActive}
                            onChange={(e) => handleActiveChange(e)} value={isActive}
                        />
                        <label>IsActive</label>
                    </Col>
                    <Col>
                        <button className="btn btn-primary" onClick={() => handleSave()}>Submit</button>
                    </Col>
                </Row>
            </Container>
            <br></br>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>IsActive</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data && data.length > 0 ?
                            data.map((item, index) => {
                                return (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        {/* <td>{item.id}</td> */}
                                        <td>{item.name}</td>
                                        <td>{item.age}</td>
                                        <td>
                                            {item.isActive === true ?
                                                <span className="badge bg-success">Active</span> :
                                                <span className="badge bg-secondary">Inactive</span>}
                                        </td>
                                        <td colSpan={2}>
                                            <button className="btn btn-primary" onClick={() => handleEdit(item.id)}>Edit</button> &nbsp;
                                            <button className="btn btn-danger" onClick={() => handleDelete(item.id)}>Delete</button>
                                        </td>
                                    </tr>
                                )
                            })
                            : (
                                <tr>
                                    <td colSpan="5" className="text-center">Loading...</td>
                                </tr>
                            )
                    }
                </tbody>
            </Table>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Update Employee</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Row>
                        <Col>
                            <input type="text" className="form-control" placeholder="Enter Name"
                                value={editName} onChange={(e) => setEditName(e.target.value)}
                            />
                        </Col>
                        <Col>
                            <input type="text" className="form-control" placeholder="Enter Age"
                                value={editAge} onChange={(e) => setEditAge(e.target.value)}
                            />
                        </Col>
                        <Col>
                            <input type="checkbox"
                                // checked={editIsActive === 1 ? true : false}
                                checked={editIsActive}
                                onChange={(e) => handleEditActiveChange(e)}
                                value={editIsActive}
                            />
                            <label>IsActive</label>
                        </Col>
                        {/* <Col>
                            <button className="btn btn-primary">Submit</button>
                        </Col> */}
                    </Row>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleUpdate}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </Fragment>
    )
}

export default CRUD;