import { observer } from "mobx-react-lite";
import { HomeView } from "../views/homeView.jsx";

const Home = observer(function Home({ model }) {
  return (
    <HomeView
      name={model.name}
      bio={model.bio}
      photo={model.photo}
      projects={model.projects}
      news={model.news}
    />
  );
});

export { Home };
