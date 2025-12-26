import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const Update = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const [value, setValues] = useState({
    name: "",
    email: "",
    phone: "",
  })

  useEffect(() => {
    axios.get("http://localhost:9001/students/" + id)
      .then(res => setValues(res.data))
      .catch(err => console.log(err))
  }, [id])

  const handleSubmit = (e) => {
    e.preventDefault()

    axios.put("http://localhost:9001/students/" + id, value)
      .then(() => {
        alert("Updated Successfully")
        navigate("/")
      })
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6 text-indigo-600">
          Update Employee
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            value={`EMP-${id}`}
            readOnly
            className="border px-3 py-2 rounded w-full bg-gray-100"
          />

          <input
            value={value.name}
            onChange={(e) => setValues({ ...value, name: e.target.value })}
            className="border px-3 py-2 rounded w-full"
            required
          />

          <input
            value={value.email}
            onChange={(e) => setValues({ ...value, email: e.target.value })}
            className="border px-3 py-2 rounded w-full"
            required
          />

          <input
            value={value.phone}
            onChange={(e) => setValues({ ...value, phone: e.target.value })}
            className="border px-3 py-2 rounded w-full"
            required
          />

          <div className="flex justify-between pt-4">
            <button className="bg-indigo-600 text-white px-6 py-2 rounded">
              Update
            </button>
            <Link to="/" className="bg-gray-500 text-white px-6 py-2 rounded">
              Back
            </Link>
          </div>

        </form>
      </div>
    </div>
  )
}

export default Update
