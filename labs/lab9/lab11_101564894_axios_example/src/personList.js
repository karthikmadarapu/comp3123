import React, { Component } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

class PersonList extends Component {
  // Define state default values
  state = {
    persons: []
  };

  // Component Lifecycle Callback
  componentDidMount() {
    axios.get(`https://randomuser.me/api/?results=10`)
      .then(res => {
        console.log(res.data);
        const persons = res.data.results;
        this.setState({ persons });
      })
      .catch(error => {
        console.error("Error fetching data: ", error);
      });
  }

  render() {
    return (
      <div>
        {/* Green Header */}
        <div style={{ backgroundColor: '#28a745', color: 'white', padding: '20px 0', textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ margin: 0 }}>User List</h1>
        </div>

        <Container>
          {this.state.persons.map((person, index) => (
            <Card key={index} className="mb-4" style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none' }}>
              <Card.Header style={{ backgroundColor: '#138496', fontWeight: 'bold' }}>
                {person.name.title} {person.name.first} {person.name.last} - {person.login.uuid}
              </Card.Header>
              <Card.Body>
                <Row className="align-items-center">
                  <Col md={3} className="text-center mb-3 mb-md-0">
                    <img 
                      src={person.picture.large} 
                      alt={`${person.name.first}`} 
                      style={{ borderRadius: '50%', width: '140px', height: '140px', objectFit: 'cover' }} 
                    />
                    <div className="mt-3">
                      <Button variant="primary" style={{ backgroundColor: '#007bff', border: 'none', padding: '6px 20px' }}>Details</Button>
                    </div>
                  </Col>
                  <Col md={9}>
                    <p style={{ margin: '4px 0' }}><strong>User Name:</strong> {person.login.username}</p>
                    <p style={{ margin: '4px 0' }}><strong>Gender:</strong> {person.gender.toUpperCase()}</p>
                    <p style={{ margin: '4px 0' }}><strong>Time Zone Description:</strong> {person.location.timezone.description}</p>
                    <p style={{ margin: '4px 0' }}><strong>Address:</strong> {`${person.location.street.number} ${person.location.street.name}, ${person.location.city}, ${person.location.state}, ${person.location.country} - ${person.location.postcode}`}</p>
                    <p style={{ margin: '4px 0' }}><strong>Email:</strong> {person.email}</p>
                    <p style={{ margin: '4px 0' }}><strong>Birth Date and Age:</strong> {person.dob.date} ({person.dob.age})</p>
                    <p style={{ margin: '4px 0' }}><strong>Register Date:</strong> {person.registered.date}</p>
                    <p style={{ margin: '4px 0' }}><strong>Phone#:</strong> {person.phone}</p>
                    <p style={{ margin: '4px 0' }}><strong>Cell#:</strong> {person.cell}</p>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Container>
      </div>
    );
  }
}

export default PersonList;