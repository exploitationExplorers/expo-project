// User 类型
export interface User {
  id: number
  email: string
  username: string
  password: string
  nickname: string
  avatar?: string
  sex: number
  company?: string
  bio?: string
  role: number
  createdAt: string
  updatedAt: string
  courses?: Course[]
  likeCourses?: Like[]
  deleted: boolean
  roleColor?: string
  roleName?: string
  sexName?: string
  
}

// Category 类型
export interface Category {
  id: number
  createdAt: string
  updatedAt: string
  name: string
  rank: number
  courses?: Course[]
}

// Course 类型
export interface Course {
  id: number
  createdAt: string
  updatedAt: string
  name: string
  image?: string
  recommended: boolean
  introductory: boolean
  content?: string
  likesCount: number
  chaptersCount: number
  category?: Category
  categoryId: number
  user?: User
  userId: number
  chapters?: Chapter[]
  likeUsers?: Like[]
}

// Chapter 类型
export interface Chapter {
  id: number
  createdAt: string
  updatedAt: string
  title: string
  content?: string
  video?: string
  rank: number
  course?: Course
  courseId: number
}

// Like 类型
export interface Like {
  id: number
  createdAt: string
  updatedAt: string
  user?: User
  userId: number
  course?: Course
  courseId: number
}

// Article 类型
export interface Article {
  id: number
  createdAt: string
  updatedAt: string
  title: string
  content?: string
}

// Setting 类型
export interface Setting {
  id: number
  createdAt: string
  updatedAt: string
  name?: string
  icp?: string
  copyright?: string
}

export interface CoursesListProps {
  courses: Course[]
  title: string
  children?: React.ReactNode
}
