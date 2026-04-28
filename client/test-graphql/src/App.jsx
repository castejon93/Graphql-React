import './App.css'
// gql is a template literal tag that parses GraphQL query strings into AST documents
import { gql } from '@apollo/client'
// useQuery executes a GraphQL query and returns loading/error/data states
import { useQuery } from '@apollo/client/react'
// useMutation executes a GraphQL mutation and returns a trigger function plus loading/error/data states
import { useMutation } from '@apollo/client/react'
import React from 'react'

// Query to fetch all users from the server.
// Returns each user's id, age, name, and isMarried fields.
const GET_USERS = gql`
  query {
    getUsers {
      id
      age
      name
      isMarried
    }
  }
`

// Query to fetch a single user by their ID.
// $id is a variable passed at call time (e.g. { variables: { id: '1' } }).
const GET_USER_BY_ID = gql`
  query getUserById($id: ID!) {
    getUserById(id: $id) {
      id
      age
      name
      isMarried
    }
  }
`

// Mutation to create a new user on the server.
// Accepts name, age, and isMarried as required variables.
// Returns the name of the newly created user.
const CREATE_USER = gql`
  mutation createUser($name: String!, $age: Int!, $isMarried: Boolean!) {
    createUser(name: $name, age: $age, isMarried: $isMarried) {
      name
    }
  }
`

function App() {

  // Local state to hold the form values for the new user being created
  const [newUser, setNewUser] = React.useState({})

  // Execute GET_USERS query on mount; Apollo returns loading, error, and data states
  const { data: getUsersData, error: getUsersError, loading: getUsersLoading } = useQuery(GET_USERS)

// Execute GET_USER_BY_ID using the first user's real MongoDB _id.
// We wait until getUsersData is available before running this query.
// 'skip' prevents the query from firing when the id isn't ready yet.
const { data: getUserByIdData, error: getUserByIdError, loading: getUserByIdLoading } = useQuery(GET_USER_BY_ID, {
    variables: { id: getUsersData?.getUsers[0]?.id },  // use real ObjectId from DB
    skip: !getUsersData?.getUsers[0]?.id               // skip if data not loaded yet
})

  // createUser is the function that triggers the mutation when called
  const [createUser] = useMutation(CREATE_USER)

  // Show a loading indicator while either query is still fetching data
  if (getUsersLoading || getUserByIdLoading) return <p>Loading...</p>;

  // Render error messages if any query failed
  if (getUsersError) return <p>Error: {getUsersError.message}</p>;
  if (getUserByIdError) return <p>Error: {getUserByIdError.message}</p>;

  // Triggered when the "Create User" button is clicked.
  // Sends the mutation with the current form values from newUser state.
  // isMarried is hardcoded to false for new users created via this form.
  const handleCreateUser = () => {
    console.log(newUser)
    createUser({ variables: { name: newUser.name, age: newUser.age, isMarried: false } })
  }

  return (
    <>
      {/* Form to collect new user data and trigger the createUser mutation */}
      <div>
        {/* Update the name field in newUser state on each keystroke */}
        <input placeholder='Name' onChange={(e) => setNewUser((prev) => ({ ...prev, name: e.target.value }))}></input>
        {/* Parse the age input as an integer before storing it in state */}
        <input placeholder='Age' type='number' onChange={(e) => setNewUser((prev) => ({ ...prev, age: parseInt(e.target.value) }))} ></input>
        <button onClick={handleCreateUser}>Create User</button>
      </div>

      {/* Display the single user fetched by ID */}
      <h1>Chosen User:</h1>
      <div>
        {getUserByIdData && (
          <div>
            <p>Name: {getUserByIdData.getUserById.name}</p>
            <p>Age: {getUserByIdData.getUserById.age}</p>
            <p>Married: {getUserByIdData.getUserById.isMarried ? 'Yes' : 'No'}</p>
          </div>
        )}
      </div>

      {/* Render the full list of users returned by GET_USERS */}
      <h1>Users</h1>
      <div>{getUsersData.getUsers.map((user) => {
        // Each user must have a unique key prop for React's reconciliation
        return (
          <div key={user.id}>
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
            <p>Married: {user.isMarried ? 'Yes' : 'No'}</p>
          </div>
        )
      })}</div>
    </>
  )
}

export default App
