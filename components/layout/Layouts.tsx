import { ReactNode } from 'react'
import Header from '@/components/layout/Headers'

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="">
      <Header />
      {children}
    </main>
  )
}

export default Layout
