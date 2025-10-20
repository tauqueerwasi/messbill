const delay = (ms = 500) => new Promise((res) => setTimeout(res, ms))

function read(key: string, fallback: any) {
  return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback))
}

function write(key: string, value: any) {
  localStorage.setItem(key, JSON.stringify(value))
}

export const mockApi = {
  async getStudents() {
    await delay(400)
    const students = read('students', Array.from({ length: 42 }).map((_, i) => ({ id: i + 1, name: `Student ${i + 1}`, room: `R-${Math.ceil((i + 1) / 2)}` })))
    return students
  },

  async addStudent(student: { name: string; room: string }) {
    await delay(300)
    const students = read('students', [])
    const id = students.length ? Math.max(...students.map((s: any) => s.id)) + 1 : 1
    students.push({ id, ...student })
    write('students', students)
    return { id, ...student }
  },

  async getInventory() {
    await delay(300)
    return read('inventory', [])
  },

  async addInventory(item: { name: string; quantity: number; price: number }) {
    await delay(300)
    const inv = read('inventory', [])
    inv.push(item)
    write('inventory', inv)
    return item
  },

  async getStaff() {
    await delay(300)
    return read('staff', [])
  },

  // TODO: Add more endpoints (attendance, payments) as needed
}
