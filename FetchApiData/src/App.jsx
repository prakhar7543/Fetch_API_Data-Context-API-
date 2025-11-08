import React from "react"
import { DataProvider } from "./components/dataContext"
import FetchApiData from "./components/fetchApiData"

function App() {
 

  return (
  <DataProvider>
    <FetchApiData />
  </DataProvider>
  )
}

export default App
