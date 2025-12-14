import { BrowserRouter as Router, Routes, Route } from "react-router";
import routes from "./routes";

function App() {
  return (
    <Router>
      <Routes>
        {routes.map((route, index) => {
          const Layout = route.layout;
          return (
            <Route key={index} element={<Layout />}>
              {route.children.map((child, index) => {
                const Comp = child.component;
                return (
                  <Route key={index} path={child.path} element={<Comp />} />
                );
              })}
            </Route>
          );
        })}
      </Routes>
    </Router>
  );
}

export default App;
