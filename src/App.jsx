import { RouterProvider, createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/homePage";
import { DetailCharacterPage } from "./pages/detailCharacter";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />
  },
  {
    path : "/character/:id",
    element: <DetailCharacterPage />
  }
])

function app(){
  return(
    <RouterProvider router={router} />
  )
}
export default app