import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import  fetchUsers  from "./features/users/userSlice"

const App = () => {
  const dispatch = useDispatch()
  const { list, status, error } = useSelector((state) => state.users)

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  if (status === "loading") return <h2>Loading...</h2>
  if (status === "failed") return <h2>Error: {error}</h2>

  return (
    <div style={{ padding: "20px" }}>
      <h1>Users List</h1>

      {status === "succeeded" && (
        <ul>
          {list.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> — {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
