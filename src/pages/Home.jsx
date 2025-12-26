import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Home = () => {

  const [data, setData] = useState([])
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  const recordsPerPage = 10

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = () => {
    axios.get("http://localhost:9001/students")
      .then(res => setData(res.data))
      .catch(err => console.log(err))
  }

  const query = search.toLowerCase()

  const filtered = data.filter(d =>
    d.name.toLowerCase().includes(query) ||
    d.email.toLowerCase().includes(query) ||
    d.phone.includes(query) ||
    (`emp-${d.id}`).includes(query)
  )

  const totalRecords = filtered.length
  const totalPages = Math.ceil(totalRecords / recordsPerPage)

  const last = page * recordsPerPage
  const first = last - recordsPerPage
  const records = filtered.slice(first, last)

  const handleDelete = (id) => {
    axios.delete("http://localhost:9001/students/" + id)
      .then(() => {
        alert("Deleted")
        fetchData()
      })
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

 
      <div className="flex justify-between items-center mb-4">
        <Link to="/create" className="bg-indigo-600 text-white px-4 py-2 rounded">
          + Add Employee
        </Link>

        <input
          placeholder="Search name / email / phone / EMP-1"
          className="border px-3 py-2 rounded w-72"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setPage(1)
          }}
        />
      </div>


      <p className="mb-3 text-gray-700 font-semibold">
        Total Records: {totalRecords}
      </p>

   
      <table className="w-full bg-white shadow rounded">
        <thead className="bg-indigo-100">
          <tr>
            <th>Emp ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {records.length ? records.map(d => (
            <tr key={d.id} className="text-center border-t">
              <td>EMP-{d.id}</td>
              <td>{d.name}</td>
              <td>{d.email}</td>
              <td>{d.phone}</td>
              <td className="flex justify-center gap-2 py-2">
                <button
                  onClick={() => handleDelete(d.id)}
                  className="bg-red-500 text-white px-3 rounded"
                >
                  Delete
                </button>
                <Link
                  to={`/update/${d.id}`}
                  className="bg-yellow-500 text-white px-3 rounded"
                >
                  Update
                </Link>
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan="5" className="py-4 text-center">
                No Data Found
              </td>
            </tr>
          )}
        </tbody>
      </table>

   
      <div className="flex justify-center items-center gap-2 mt-6">

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className={`px-3 py-1 rounded ${
            page === 1 ? "bg-gray-300" : "bg-indigo-600 text-white"
          }`}
        >
          Previous
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-3 py-1 rounded ${
              page === i + 1 ? "bg-indigo-600 text-white" : "bg-gray-300"
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className={`px-3 py-1 rounded ${
            page === totalPages ? "bg-gray-300" : "bg-indigo-600 text-white"
          }`}
        >
          Next
        </button>

      </div>

    </div>
  )
}

export default Home
