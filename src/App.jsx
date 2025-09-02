import "./App.css";
import MyFooter from "./components/MyFooter";
import MyNavBar from "./components/MyNavBar";
import "bootstrap/dist/css/bootstrap.min.css";
import TvShowsHeader from "./components/TvShowsHeader";
import Galerie from "./components/Galerie";
import EditProfile from "./components/EditProfile";
import Settings from "./components/Settings";
function App() {
  return (
    <>
      <MyNavBar />
      {/* <TvShowsHeader /> */}
      {/* <Galerie name="Star Wars" />
      <Galerie name="Harry Potter" />
      <Galerie name="Marvel" /> */}
      {/* sezione profilo */}
      <EditProfile />
      {/* sezione Settings */}
      {/* <Settings /> */}
      <MyFooter />
    </>
  );
}

export default App;
