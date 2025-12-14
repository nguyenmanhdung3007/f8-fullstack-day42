import DefaultLayout from "./layouts/DefaultLayout";
import paths from "./configs/paths";
import Home from "./pages/Home";
import AuthLayout from "./layouts/AuthLayout";
import AuthLogin from "./pages/Auth/Login";
import AuthRegister from "./pages/Auth/Register";
import NoLayout from "./layouts/NoLayout";
import NotFound from "./pages/NotFound";

const routes = [
  {
    layout: DefaultLayout,
    children: [{ path: paths.home, component: Home }],
  },
  {
    layout: AuthLayout,
    children: [
      { path: paths.login, component: AuthLogin },
      { path: paths.register, component: AuthRegister },
    ],
  },
  {
    layout: NoLayout,
    children: [{ path: paths.notFound, component: NotFound }],
  },
];

export default routes;
