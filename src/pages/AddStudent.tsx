import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useQueryClient, useMutation } from '@tanstack/react-query'
import { mockApi } from '../api/mockApi'
import { useNavigate } from 'react-router-dom'

// Types
type FormValues = { 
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
}

// Course and Branch Options
const COURSES = ['B.Tech', 'B.Sc', 'B.Com', 'B.A', 'M.Tech', 'M.Sc', 'MBA', 'PhD'] as const;
const BRANCHES = {
  'B.Tech': ['Computer Science', 'Mechanical', 'Electrical', 'Civil', 'Electronics', 'Information Technology'],
  'B.Sc': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science'],
  'B.Com': ['Accounts', 'Business', 'Economics'],
  'B.A': ['English', 'History', 'Political Science', 'Sociology'],
  'M.Tech': ['Computer Science', 'Mechanical', 'Electrical'],
  'M.Sc': ['Mathematics', 'Physics', 'Chemistry'],
  'MBA': ['Marketing', 'Finance', 'HR', 'Operations'],
  'PhD': ['Computer Science', 'Mathematics', 'Physics']
} as const;

const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'] as const;
const SEMESTERS = ['1st Sem', '2nd Sem', '3rd Sem', '4th Sem', '5th Sem', '6th Sem', '7th Sem', '8th Sem'] as const;
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'] as const;

// Validation Schema
const schema = yup.object({
  name: yup.string()
    .required('Full name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must not exceed 50 characters')
    .matches(/^[A-Za-z\s]+$/, 'Name can only contain letters and spaces'),
  
  fatherName: yup.string()
    .required("Father's name is required")
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must not exceed 50 characters')
    .matches(/^[A-Za-z\s]+$/, 'Name can only contain letters and spaces'),
  
  email: yup.string()
    .required('Email is required')
    .email('Please enter a valid email address'),
  
  phone: yup.string()
    .required('Phone number is required')
    .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
  
  universityRollNo: yup.string()
    .required('University roll number is required')
    .matches(/^[A-Za-z0-9]+$/, 'Only letters and numbers allowed'),
  
  classRollNo: yup.string()
    .required('Class roll number is required')
    .matches(/^[0-9]+$/, 'Only numbers allowed'),
  
  course: yup.string().required('Course is required'),
  branch: yup.string().required('Branch is required'),
  year: yup.string().required('Year is required'),
  semester: yup.string().required('Semester is required'),
  room: yup.string().required('Room number is required'),
  
  address: yup.string()
    .required('Address is required')
    .min(10, 'Address must be at least 10 characters')
    .max(200, 'Address must not exceed 200 characters'),
  
  dateOfBirth: yup.string()
    .required('Date of birth is required')
    .test('age', 'Student must be at least 16 years old', (value) => {
      if (!value) return false;
      const birthDate = new Date(value);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      return age >= 16;
    }),
  
  bloodGroup: yup.string().required('Blood group is required'),
  
  emergencyContact: yup.string()
    .required('Emergency contact is required')
    .matches(/^[0-9]{10}$/, 'Emergency contact must be 10 digits')
})

export default function AddStudent() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [selectedCourse, setSelectedCourse] = useState('')
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  // React Hook Form
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      course: '',
      branch: '',
      year: '',
      semester: '',
      bloodGroup: ''
    }
  })

  // Watch course changes to update branch options
  const watchedCourse = watch('course')

  // Handle image upload
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        alert('Image size must be less than 2MB')
        return
      }
      
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // Remove image
  const handleRemoveImage = () => {
    setImagePreview(null)
  }

  // React Query Mutation
  const addStudentMutation = useMutation({
    mutationFn: (studentData: FormValues) => mockApi.addStudent({
      ...studentData,
      image: imagePreview
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] })
      alert('Student added successfully!')
      reset()
      setImagePreview(null)
      navigate('/students')
    },
    onError: (error: Error) => {
      console.error('Failed to add student:', error)
      alert(`Failed to add student: ${error.message}`)
    }
  })

  // Form submit handler
  async function onSubmit(values: FormValues) {
    try {
      await addStudentMutation.mutateAsync(values)
    } catch (error) {
      console.error('Submission error:', error)
    }
  }

  // Handle cancel
  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
      navigate('/students')
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Add New Student</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Personal Information Section */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold mb-4 text-blue-600 border-b pb-2">Personal Information</h2>
        </div>

        {/* Profile Image Upload */}
        <div className="md:col-span-2 flex flex-col items-center">
          <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center mb-4 overflow-hidden">
            {imagePreview ? (
              <div className="relative">
                <img 
                  src={imagePreview} 
                  alt="Profile preview" 
                  className="w-32 h-32 rounded-full object-cover"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                >
                  ×
                </button>
              </div>
            ) : (
              <span className="text-gray-400">No Image</span>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <p className="text-xs text-gray-500 mt-1">Upload profile picture (Max 2MB)</p>
        </div>

        {/* Name Fields */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name *
          </label>
          <input 
            type="text"
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="Enter student's full name"
            {...register('name')}
          />
          {errors.name && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.name.message}</div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Father's Name *
          </label>
          <input 
            type="text"
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.fatherName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="Enter father's name"
            {...register('fatherName')}
          />
          {errors.fatherName && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.fatherName.message}</div>
          )}
        </div>

        {/* Contact Information */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address *
          </label>
          <input 
            type="email"
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="Enter email address"
            {...register('email')}
          />
          {errors.email && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.email.message}</div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number *
          </label>
          <input 
            type="tel"
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="Enter 10-digit phone number"
            {...register('phone')}
          />
          {errors.phone && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.phone.message}</div>
          )}
        </div>

        {/* Academic Information Section */}
        <div className="md:col-span-2 mt-4">
          <h2 className="text-xl font-semibold mb-4 text-green-600 border-b pb-2">Academic Information</h2>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            University Roll No *
          </label>
          <input 
            type="text"
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.universityRollNo ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="Enter university roll number"
            {...register('universityRollNo')}
          />
          {errors.universityRollNo && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.universityRollNo.message}</div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Class Roll No *
          </label>
          <input 
            type="text"
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.classRollNo ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="Enter class roll number"
            {...register('classRollNo')}
          />
          {errors.classRollNo && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.classRollNo.message}</div>
          )}
        </div>

        {/* Course and Branch */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Course *
          </label>
          <select 
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.course ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            {...register('course')}
            onChange={(e) => {
              setSelectedCourse(e.target.value)
              setValue('branch', '') // Reset branch when course changes
            }}
          >
            <option value="">Select Course</option>
            {COURSES.map(course => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>
          {errors.course && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.course.message}</div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Branch *
          </label>
          <select 
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.branch ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            {...register('branch')}
            disabled={!watchedCourse}
          >
            <option value="">Select Branch</option>
            {watchedCourse && BRANCHES[watchedCourse as keyof typeof BRANCHES]?.map(branch => (
              <option key={branch} value={branch}>{branch}</option>
            ))}
          </select>
          {errors.branch && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.branch.message}</div>
          )}
        </div>

        {/* Year and Semester */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Year *
          </label>
          <select 
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.year ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            {...register('year')}
          >
            <option value="">Select Year</option>
            {YEARS.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
          {errors.year && (
            <div className="text-sm text-red-500 mt-1">⚠️ {errors.year.message}</div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Semester *
          </label>
          <select 
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.semester ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            {...register('semester')}
          >
            <option value="">Select Semester</option>
            {SEMESTERS.map(sem => (
              <option key={sem} value={sem}>{sem}</option>
            ))}
          </select>
          {errors.semester && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.semester.message}</div>
          )}
        </div>

        {/* Additional Information Section */}
        <div className="md:col-span-2 mt-4">
          <h2 className="text-xl font-semibold mb-4 text-purple-600 border-b pb-2">Additional Information</h2>
        </div>

        {/* Room and Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Room Number *
          </label>
          <input 
            type="text"
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.room ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="Enter room number"
            {...register('room')}
          />
          {errors.room && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.room.message}</div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Blood Group *
          </label>
          <select 
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.bloodGroup ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            {...register('bloodGroup')}
          >
            <option value="">Select Blood Group</option>
            {BLOOD_GROUPS.map(group => (
              <option key={group} value={group}>{group}</option>
            ))}
          </select>
          {errors.bloodGroup && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.bloodGroup.message}</div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date of Birth *
          </label>
          <input 
            type="date"
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.dateOfBirth ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            {...register('dateOfBirth')}
          />
          {errors.dateOfBirth && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.dateOfBirth.message}</div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Emergency Contact *
          </label>
          <input 
            type="tel"
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.emergencyContact ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="Enter emergency contact number"
            {...register('emergencyContact')}
          />
          {errors.emergencyContact && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.emergencyContact.message}</div>
          )}
        </div>

        {/* Address - Full Width */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Permanent Address *
          </label>
          <textarea 
            className={`border p-2 w-full rounded-md focus:outline-none focus:ring-2 ${
              errors.address ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="Enter complete permanent address"
            rows={3}
            {...register('address')}
          />
          {errors.address && (
            <div className="text-sm text-red-600 mt-1">⚠️ {errors.address.message}</div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="md:col-span-2 flex gap-3 pt-4 border-t">
          <button 
            type="submit"
            disabled={addStudentMutation.isPending}
            className={`px-6 py-3 rounded-md font-medium flex-1 ${
              addStudentMutation.isPending 
                ? 'bg-green-400 cursor-not-allowed' 
                : 'bg-green-600 hover:bg-green-700'
            } text-white transition-colors`}
          >
            {addStudentMutation.isPending ? 'Adding Student...' : 'Add Student'}
          </button>
          
          <button 
            type="button"
            onClick={handleCancel}
            className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-md font-medium flex-1 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>

      {/* Loading State */}
      {addStudentMutation.isPending && (
        <div className="mt-4 p-3 bg-blue-50 text-blue-700 rounded-md text-center">
          Adding student to database...
        </div>
      )}
    </div>
  )
}