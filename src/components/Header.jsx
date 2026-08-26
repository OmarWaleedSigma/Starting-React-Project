import { getRandomIndex } from "../utils/functions.js";
import imagePath from "../assets/react-core-concepts.png";
const NAME_ARRAY = ["Fundamental", "core", "important", "crucial"];
export default function Header() {
  const randomIndex = getRandomIndex(NAME_ARRAY.length - 1);
  return (
    <header>
      <img src={imagePath} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {NAME_ARRAY[randomIndex]} React concepts you will need for almost any
        app you are going to build!
      </p>
    </header>
  );
}
