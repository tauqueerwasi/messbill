import React, { useState, useEffect, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { mockApi } from '../api/mockApi'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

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
}

type BillItem = {
  id: string;
  description: string;
  quantity: number;
  price: number;
  service: number;
  total: number;
}

// Predefined courses and branches
const COURSE_OPTIONS = [
  'B.Tech',
  'B.Sc', 
  'B.Com',
  'B.A',
  'M.Tech',
  'M.Sc',
  'MBA',
  'PhD'
];

const BRANCH_OPTIONS = {
  'B.Tech': ['Computer Science', 'Mechanical', 'Electrical', 'Civil', 'Electronics', 'Information Technology'],
  'B.Sc': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science'],
  'B.Com': ['Accounts', 'Business', 'Economics'],
  'B.A': ['English', 'History', 'Political Science', 'Sociology'],
  'M.Tech': ['Computer Science', 'Mechanical', 'Electrical'],
  'M.Sc': ['Mathematics', 'Physics', 'Chemistry'],
  'MBA': ['Marketing', 'Finance', 'HR', 'Operations'],
  'PhD': ['Computer Science', 'Mathematics', 'Physics']
};

// Common year options that might match your data
const COMMON_YEAR_OPTIONS = [
  '1st Year', 'First Year', '1st', '1',
  '2nd Year', 'Second Year', '2nd', '2', 
  '3rd Year', 'Third Year', '3rd', '3',
  '4th Year', 'Fourth Year', '4th', '4'
];

export default function Mess() {
  const [selectedCourse, setSelectedCourse] = useState('')
  const [selectedBranch, setSelectedBranch] = useState('')
  const [selectedYear, setSelectedYear] = useState('')
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7) // YYYY-MM
  )
  const [billItems, setBillItems] = useState<BillItem[]>([])
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([])
  const billRef = useRef<HTMLDivElement>(null)

  const { data: students = [], isLoading } = useQuery<Student[]>({
    queryKey: ['students'],
    queryFn: () => mockApi.getStudents()
  })

  // Get available branches based on selected course
  const availableBranches = selectedCourse ? (BRANCH_OPTIONS[selectedCourse as keyof typeof BRANCH_OPTIONS] || []) : [];

  // Get available years from actual students data
  const availableYears = Array.from(new Set(
    students
      .filter(s => s.course === selectedCourse && s.branch === selectedBranch)
      .map(s => s.year)
      .filter(year => year && year.trim() !== '') // Remove empty years
  ));

  // If no years found in data, use common year options
  const yearOptions = availableYears.length > 0 ? availableYears : COMMON_YEAR_OPTIONS;

  // Debug: Log available data
  useEffect(() => {
    console.log('Available Years:', availableYears);
    console.log('Selected Course:', selectedCourse);
    console.log('Selected Branch:', selectedBranch);
    console.log('All Students:', students);
  }, [selectedCourse, selectedBranch, availableYears, students]);

  // Filter students based on selections
  useEffect(() => {
    if (selectedCourse && selectedBranch && selectedYear) {
      console.log('Filtering with:', { selectedCourse, selectedBranch, selectedYear });
      
      const filtered = students.filter(student => {
        const matches = 
          student.course === selectedCourse &&
          student.branch === selectedBranch &&
          student.year === selectedYear;
        
        console.log('Student:', student.name, 'Matches:', matches);
        return matches;
      });
      
      console.log('Filtered Students:', filtered);
      setFilteredStudents(filtered)
      
      // Initialize bill items for filtered students
      const initialBillItems: BillItem[] = filtered.map(student => ({
        id: student.id,
        description: `Mess Charges - ${student.name}`,
        quantity: 30, // Default 30 days
        price: 50, // Default price per diet
        service: 100, // Default service charge
        total: (30 * 50) + 100 // Initial total
      }))
      setBillItems(initialBillItems)
    } else {
      setFilteredStudents([])
      setBillItems([])
    }
  }, [selectedCourse, selectedBranch, selectedYear, students])

  // Reset branch when course changes
  useEffect(() => {
    setSelectedBranch('')
    setSelectedYear('')
  }, [selectedCourse])

  // Reset year when branch changes
  useEffect(() => {
    setSelectedYear('')
  }, [selectedBranch])

  // Update bill item
  const updateBillItem = (studentId: string, field: keyof BillItem, value: number) => {
    setBillItems(prev => prev.map(item => {
      if (item.id === studentId) {
        const updated = { ...item, [field]: value }
        // Recalculate total if quantity, price, or service changes
        if (field === 'quantity' || field === 'price' || field === 'service') {
          updated.total = (updated.quantity * updated.price) + updated.service
        }
        return updated
      }
      return item
    }))
  }

  // Calculate totals
  const calculateTotals = () => {
    const foodTotal = billItems.reduce((sum, item) => sum + (item.quantity * item.price), 0)
    const serviceTotal = billItems.reduce((sum, item) => sum + item.service, 0)
    const grandTotal = foodTotal + serviceTotal
    
    return { foodTotal, serviceTotal, grandTotal }
  }

  const { foodTotal, serviceTotal, grandTotal } = calculateTotals()

  // Generate PDF
  const generatePDF = async () => {
    if (!billRef.current) return

    try {
      const canvas = await html2canvas(billRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const imgWidth = 210
      const pageHeight = 295
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)
      pdf.save(`Mess-Bill-${selectedMonth}-${selectedCourse}-${selectedBranch}.pdf`)
      
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Error generating PDF. Please try again.')
    }
  }

  // Reset form
  const handleReset = () => {
    setSelectedCourse('')
    setSelectedBranch('')
    setSelectedYear('')
    setSelectedMonth(new Date().toISOString().slice(0, 7))
    setFilteredStudents([])
    setBillItems([])
  }

  // Handle bulk update for all students
  const handleBulkUpdate = (field: 'quantity' | 'price' | 'service', value: number) => {
    setBillItems(prev => prev.map(item => {
      const updated = { ...item, [field]: value }
      if (field === 'quantity' || field === 'price' || field === 'service') {
        updated.total = (updated.quantity * updated.price) + updated.service
      }
      return updated
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            <i className="fa-solid fa-receipt text-blue-600 mr-3"></i>
            Hostel Mess Bill Generator
          </h1>
          <p className="text-gray-600 text-lg">Generate professional mess bills for students</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
            {/* Course Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <i className="fa-solid fa-graduation-cap mr-2"></i>
                Course *
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="">Select Course</option>
                {COURSE_OPTIONS.map(course => (
                  <option key={course} value={course}>{course}</option>
                ))}
              </select>
            </div>

            {/* Branch Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <i className="fa-solid fa-code-branch mr-2"></i>
                Branch *
              </label>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                disabled={!selectedCourse}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
              >
                <option value="">Select Branch</option>
                {availableBranches.map(branch => (
                  <option key={branch} value={branch}>{branch}</option>
                ))}
              </select>
            </div>

            {/* Year Selection - FIXED */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <i className="fa-solid fa-calendar-alt mr-2"></i>
                Year *
              </label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                disabled={!selectedBranch}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
              >
                <option value="">Select Year</option>
                {yearOptions.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            {/* Month Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <i className="fa-solid fa-calendar mr-2"></i>
                Billing Month *
              </label>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col justify-end space-y-2">
              <button
                onClick={generatePDF}
                disabled={!selectedCourse || !selectedBranch || !selectedYear}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                <i className="fa-solid fa-file-pdf mr-2"></i>
                Generate PDF
              </button>
              <button
                onClick={handleReset}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
              >
                <i className="fa-solid fa-refresh mr-2"></i>
                Reset
              </button>
            </div>
          </div>

          {/* Debug Info - Remove in production */}
          {process.env.NODE_ENV === 'development' && (
            <div className="bg-gray-100 border border-gray-300 rounded-lg p-3 mb-4">
              <h4 className="font-semibold text-gray-700 mb-2">Debug Info:</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                <div>Selected Course: <span className="font-medium">{selectedCourse || 'None'}</span></div>
                <div>Selected Branch: <span className="font-medium">{selectedBranch || 'None'}</span></div>
                <div>Selected Year: <span className="font-medium">{selectedYear || 'None'}</span></div>
                <div>Available Years: <span className="font-medium">{yearOptions.length}</span></div>
              </div>
            </div>
          )}

          {/* Bulk Update Controls */}
          {filteredStudents.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <h3 className="font-semibold text-yellow-800 mb-3">Bulk Update for All Students</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-yellow-700 mb-1">Diet Quantity</label>
                  <input
                    type="number"
                    defaultValue={30}
                    onChange={(e) => handleBulkUpdate('quantity', Number(e.target.value))}
                    className="w-full border border-yellow-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-500"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-yellow-700 mb-1">Price per Diet (₹)</label>
                  <input
                    type="number"
                    defaultValue={50}
                    onChange={(e) => handleBulkUpdate('price', Number(e.target.value))}
                    className="w-full border border-yellow-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-500"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-yellow-700 mb-1">Service Charge (₹)</label>
                  <input
                    type="number"
                    defaultValue={100}
                    onChange={(e) => handleBulkUpdate('service', Number(e.target.value))}
                    className="w-full border border-yellow-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-500"
                    min="0"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Student Count */}
          {filteredStudents.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-semibold text-blue-800">
                    {filteredStudents.length} students found
                  </span>
                  <span className="text-blue-600 ml-2">
                    ({selectedCourse} - {selectedBranch} - {selectedYear})
                  </span>
                </div>
                <div className="text-lg font-bold text-blue-700">
                  Grand Total: ₹{grandTotal.toFixed(2)}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bill Table */}
        {filteredStudents.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div ref={billRef} className="p-8">
              {/* Bill Header for PDF */}
              <div className="text-center mb-8 border-b-2 border-gray-300 pb-4">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">HOSTEL MESS BILL</h2>
                <p className="text-gray-600 text-lg">
                  For the month of {new Date(selectedMonth + '-01').toLocaleDateString('en-IN', { 
                    year: 'numeric', 
                    month: 'long' 
                  })}
                </p>
                <p className="text-gray-500">
                  {selectedCourse} - {selectedBranch} - {selectedYear}
                </p>
              </div>

              {/* Bill Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-800 text-white">
                      <th className="border border-gray-600 px-4 py-3 text-left">S.No</th>
                      <th className="border border-gray-600 px-4 py-3 text-left">Room No</th>
                      <th className="border border-gray-600 px-4 py-3 text-left">Student Name</th>
                      <th className="border border-gray-600 px-4 py-3 text-left">Roll No</th>
                      <th className="border border-gray-600 px-4 py-3 text-center">Diet Qty</th>
                      <th className="border border-gray-600 px-4 py-3 text-center">Price/Diet</th>
                      <th className="border border-gray-600 px-4 py-3 text-center">Service</th>
                      <th className="border border-gray-600 px-4 py-3 text-center">Total (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student, index) => {
                      const billItem = billItems.find(item => item.id === student.id)
                      return (
                        <tr key={student.id} className="hover:bg-gray-50">
                          <td className="border border-gray-300 px-4 py-3 font-medium">{index + 1}</td>
                          <td className="border border-gray-300 px-4 py-3 font-medium">{student.room}</td>
                          <td className="border border-gray-300 px-4 py-3">
                            <div className="font-medium">{student.name}</div>
                            <div className="text-sm text-gray-600">{student.fatherName}</div>
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-sm">
                            {student.universityRollNo}
                          </td>
                          <td className="border border-gray-300 px-4 py-3">
                            <input
                              type="number"
                              value={billItem?.quantity || 0}
                              onChange={(e) => updateBillItem(student.id, 'quantity', Number(e.target.value))}
                              className="w-20 text-center border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500"
                              min="0"
                            />
                          </td>
                          <td className="border border-gray-300 px-4 py-3">
                            <input
                              type="number"
                              value={billItem?.price || 0}
                              onChange={(e) => updateBillItem(student.id, 'price', Number(e.target.value))}
                              className="w-20 text-center border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500"
                              min="0"
                            />
                          </td>
                          <td className="border border-gray-300 px-4 py-3">
                            <input
                              type="number"
                              value={billItem?.service || 0}
                              onChange={(e) => updateBillItem(student.id, 'service', Number(e.target.value))}
                              className="w-20 text-center border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500"
                              min="0"
                            />
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-green-700">
                            ₹{(billItem?.total || 0).toFixed(2)}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Totals Section */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-2xl font-bold text-blue-700">₹{foodTotal.toFixed(2)}</div>
                  <div className="text-blue-600 font-medium">Food Total</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-2xl font-bold text-green-700">₹{serviceTotal.toFixed(2)}</div>
                  <div className="text-green-600 font-medium">Service Charges</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="text-2xl font-bold text-purple-700">₹{grandTotal.toFixed(2)}</div>
                  <div className="text-purple-600 font-medium">Grand Total</div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-8 text-center text-gray-500 text-sm border-t pt-4">
                <p>Generated on {new Date().toLocaleDateString('en-IN', { 
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}</p>
                <p className="mt-1">Hostel Mess Management System | This is a computer generated bill</p>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredStudents.length === 0 && selectedCourse && selectedBranch && selectedYear && (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg">
            <i className="fa-solid fa-users text-gray-400 text-6xl mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Students Found</h3>
            <p className="text-gray-500">No students match the selected criteria in the database</p>
          </div>
        )}

        {/* Instructions */}
        {!selectedCourse && (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg">
            <i className="fa-solid fa-hand-pointer text-blue-400 text-6xl mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Select Course to Begin</h3>
            <p className="text-gray-500">Choose a course from the dropdown above to start generating bills</p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading students data...</p>
          </div>
        )}
      </div>
    </div>
  )
}