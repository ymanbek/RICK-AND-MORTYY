import { useState } from "react";
import { Login } from "./componnents/login/Login";
import Header from "./layout/Header";
import { Admin } from "./componnents/admin/Admin";
import { User } from "./componnents/users/User";
import Counter from "./componnents/counter/Counter";
import { RickMorty } from "./componnents/rick&morty/RickEndMorty";
const App = () => {
  const [data, setData] = useState({});
  const [isLogged, setIsLogged] = useState(false);
  const [page, setPage] = useState("admin");

  const handleLogin = (email, password) => {
    setData({ email: email, password: password });
    setIsLogged(true);
    console.log(data);
  };

  const navigateToAdmin = (e, page) => {
    e.preventDefault();
    setPage(page);
  };
  console.log(data);

  return (
    <>
      <Header isLogged={isLogged} navigateToAdmin={navigateToAdmin} />

      {!isLogged && <Login onLogin={handleLogin} />}

      {isLogged && page === "admin" && <Admin />}
      {isLogged && page === "users" && <User />}
      {isLogged && page === "counter" && <Counter />}
      {isLogged && page === 'rick-morty' && <RickMorty/>}
    </>
  );
};
export default App;
