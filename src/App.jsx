import './App.css'
import Button from "./components/Button.jsx";
import Product from "./components/Product.jsx";
import HandyBag from "./assets/bag_1.png";
import StylishBag from "./assets/bag_2.png";
import SimpleBag from "./assets/bag_3.png";
import TrendyBag from "./assets/bag_4.png";
import Logo from "./assets/brand.png";
import Tile from "./components/Tile.jsx";
import People from "./assets/our_story.png";

function App() {
    return (
        <>
            <h1>Handbags & Purses</h1>
            <nav>
                <Button text="to the collection" />
                <Button text="shop all bags" />
                <Button text="pre-orders" disabled={true} />
            </nav>
            <main>
                <Product src={HandyBag} alt="the handy bag" text="The handy bag" price="400" label="Best seller" />
                <Product src={StylishBag} alt="the stylish bag" text="The stylish bag" price="250" label="Best seller" />
                <Product src={SimpleBag} alt="the simple bag"  text="The simple bag" price="300" label="New collection" />
                <Product src={TrendyBag} alt="the trendy bag" text="The trendy bag"  price="150" label="New collection" />
            </main>
            <footer>
                <Tile>
                    <h2>The brand</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloremque hic nesciunt possimus praesentium quis! Adipisci atque blanditiis, dignissimos distinctio eum eveniet explicabo, hic libero nihil possimus quaerat quos tenetur ullam?</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto libero magnam reprehenderit soluta. Consectetur dignissimos eaque numquam qui velit. Fugiat.</p>
                </Tile>
                <Tile>
                    <img src={Logo} alt="Logo" />
                </Tile>
                <Tile>
                    <img src={People} alt="people" />
                </Tile>
                <Tile>
                    <h2>Our story</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores commodi delectus eveniet excepturi id incidunt, minus necessitatibus numquam porro possimus repudiandae temporibus unde voluptatibus. Deserunt dicta fugiat odio praesentium quae.</p>
                </Tile>
            </footer>
        </>
    );
}

export default App
