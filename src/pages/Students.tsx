import React, { useMemo, useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { mockApi } from '../api/mockApi'
import { Link } from 'react-router-dom'

type Student = {
  id: string;
  name: string;
  fatherName: string;
  email: string;
  phone: string;
  universityRollNo: string;
  classRollNo: string;
  course: string;
  branch: string;
  year: string;
  semester: string;
  room: string;
  address: string;
  dateOfBirth: string;
  bloodGroup: string;
  emergencyContact: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
  paymentStatus?: boolean;
  lastPaymentDate?: string;
}

export default function Students() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [filterCourse, setFilterCourse] = useState('')
  const [filterYear, setFilterYear] = useState('')
  const [filterPayment, setFilterPayment] = useState('')
  const per = 10

  const queryClient = useQueryClient()

  const { data: students = [], isLoading, error } = useQuery({
    queryKey: ['students'],
    queryFn: () => mockApi.getStudents()
  })

  // Toggle payment status mutation
  const togglePaymentMutation = useMutation({
    mutationFn: async ({ studentId, status }: { studentId: string, status: boolean }) => {
      // Update payment status in localStorage
      const studentsData: Student[] = JSON.parse(localStorage.getItem('students') || '[]')
      const updatedStudents = studentsData.map(student => 
        student.id === studentId 
          ? { 
              ...student, 
              paymentStatus: status,
              lastPaymentDate: status ? new Date().toISOString().split('T')[0] : undefined
            } 
          : student
      )
      localStorage.setItem('students', JSON.stringify(updatedStudents))
      return { studentId, status }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] })
    }
  })

  // Filter students based on search and filters
  const filtered = useMemo(() => {
    return students.filter((student: Student) => {
      const matchesSearch = 
        student.name.toLowerCase().includes(query.toLowerCase()) ||
        student.universityRollNo.toLowerCase().includes(query.toLowerCase()) ||
        student.classRollNo.toLowerCase().includes(query.toLowerCase()) ||
        student.room.toLowerCase().includes(query.toLowerCase()) ||
        student.course.toLowerCase().includes(query.toLowerCase()) ||
        student.branch.toLowerCase().includes(query.toLowerCase())

      const matchesCourse = filterCourse ? student.course === filterCourse : true
      const matchesYear = filterYear ? student.year === filterYear : true
      const matchesPayment = filterPayment ? 
        (filterPayment === 'paid' ? student.paymentStatus : 
         filterPayment === 'unpaid' ? !student.paymentStatus : true) : true

      return matchesSearch && matchesCourse && matchesYear && matchesPayment
    })
  }, [students, query, filterCourse, filterYear, filterPayment])

  // Pagination
  const totalPages = Math.ceil(filtered.length / per)
  const pageItems = filtered.slice((page - 1) * per, page * per)

  // Get unique courses and years for filters
  const uniqueCourses = useMemo(() => 
    Array.from(new Set(students.map((s: Student) => s.course))).filter(Boolean), 
    [students]
  )

  const uniqueYears = useMemo(() => 
    Array.from(new Set(students.map((s: Student) => s.year))).filter(Boolean), 
    [students]
  )

  // Handle payment status toggle
  const handlePaymentToggle = (studentId: string, currentStatus: boolean) => {
    if (window.confirm(`Are you sure you want to mark payment as ${currentStatus ? 'unpaid' : 'paid'}?`)) {
      togglePaymentMutation.mutate({ studentId, status: !currentStatus })
    }
  }

  // Calculate statistics
  const stats = useMemo(() => {
    const totalStudents = students.length
    const paidStudents = students.filter((s: Student) => s.paymentStatus).length
    const unpaidStudents = totalStudents - paidStudents
    
    return { totalStudents, paidStudents, unpaidStudents }
  }, [students])

  if (isLoading) return (
    <div className="p-6 flex justify-center items-center min-h-64">
      <div className="text-lg">Loading students...</div>
    </div>
  )

  if (error) return (
    <div className="p-6 text-red-600">
      Error loading students: {(error as Error).message}
    </div>
  )

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Student Management</h1>
        <Link 
          to="/add-student"
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          Add New Student
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="text-2xl font-bold text-blue-600">{stats.totalStudents}</div>
          <div className="text-gray-600">Total Students</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="text-2xl font-bold text-green-600">{stats.paidStudents}</div>
          <div className="text-gray-600">Paid Students</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="text-2xl font-bold text-red-600">{stats.unpaidStudents}</div>
          <div className="text-gray-600">Unpaid Students</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="text-2xl font-bold text-purple-600">{filtered.length}</div>
          <div className="text-gray-600">Filtered Results</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow border mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
            <input 
              value={query} 
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(1)
              }}
              placeholder="Search by name, roll no, room..."
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Course Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
            <select 
              value={filterCourse} 
              onChange={(e) => {
                setFilterCourse(e.target.value)
                setPage(1)
              }}
              className="border p-2 rounded w-full"
            >
              <option value="">All Courses</option>
              {uniqueCourses.map(course => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
          </div>

          {/* Year Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
            <select 
              value={filterYear} 
              onChange={(e) => {
                setFilterYear(e.target.value)
                setPage(1)
              }}
              className="border p-2 rounded w-full"
            >
              <option value="">All Years</option>
              {uniqueYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {/* Payment Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment</label>
            <select 
              value={filterPayment} 
              onChange={(e) => {
                setFilterPayment(e.target.value)
                setPage(1)
              }}
              className="border p-2 rounded w-full"
            >
              <option value="">All</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
            </select>
          </div>

          {/* Clear Filters */}
          <div className="flex items-end">
            <button 
              onClick={() => {
                setQuery('')
                setFilterCourse('')
                setFilterYear('')
                setFilterPayment('')
                setPage(1)
              }}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded w-full transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left text-sm font-semibold text-gray-700">Photo</th>
                <th className="p-3 text-left text-sm font-semibold text-gray-700">Student Info</th>
                <th className="p-3 text-left text-sm font-semibold text-gray-700">Academic Info</th>
                <th className="p-3 text-left text-sm font-semibold text-gray-700">Contact</th>
                <th className="p-3 text-left text-sm font-semibold text-gray-700">Room</th>
                <th className="p-3 text-left text-sm font-semibold text-gray-700">Payment</th>
                <th className="p-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {pageItems.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-500">
                    No students found matching your filters.
                  </td>
                </tr>
              ) : (
                pageItems.map((student: Student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    {/* Photo */}
                    <td className="p-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                        {student.image ? (
                          <img 
                            src={student.image} 
                            alt={student.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-gray-400 text-xs">No Image</span>
                        )}
                      </div>
                    </td>

                    {/* Student Info */}
                    <td className="p-3">
                      <div className="font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-600">
                        <div>Father: {student.fatherName}</div>
                        <div>DOB: {new Date(student.dateOfBirth).toLocaleDateString()}</div>
                        <div>Blood: {student.bloodGroup}</div>
                      </div>
                    </td>

                    {/* Academic Info */}
                    <td className="p-3">
                      <div className="text-sm">
                        <div className="font-medium">{student.course} - {student.branch}</div>
                        <div>{student.year} • {student.semester}</div>
                        <div>Univ Roll: {student.universityRollNo}</div>
                        <div>Class Roll: {student.classRollNo}</div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="p-3">
                      <div className="text-sm">
                        <div>{student.email}</div>
                        <div>{student.phone}</div>
                        <div className="text-red-600">Emergency: {student.emergencyContact}</div>
                      </div>
                    </td>

                    {/* Room */}
                    <td className="p-3">
                      <div className="font-medium text-center text-lg bg-blue-50 text-blue-700 py-1 px-3 rounded">
                        {student.room}
                      </div>
                    </td>

                    {/* Payment Status */}
                    <td className="p-3">
                      <button
                        onClick={() => handlePaymentToggle(student.id, !!student.paymentStatus)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                          student.paymentStatus 
                            ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                            : 'bg-red-100 text-red-800 hover:bg-red-200'
                        }`}
                      >
                        {student.paymentStatus ? 'Paid' : 'Unpaid'}
                      </button>
                      {student.lastPaymentDate && (
                        <div className="text-xs text-gray-500 mt-1">
                          Paid on: {new Date(student.lastPaymentDate).toLocaleDateString()}
                        </div>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200">
                          Edit
                        </button>
                        <button className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {((page - 1) * per) + 1} to {Math.min(page * per, filtered.length)} of {filtered.length} students
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 border rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Previous
            </button>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`w-10 h-10 rounded ${
                    page === pageNum 
                      ? 'bg-blue-600 text-white' 
                      : 'border hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 border rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}