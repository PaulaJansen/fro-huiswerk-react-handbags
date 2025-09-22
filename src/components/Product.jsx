import './Product.css';

function Product({src, alt, text, price, label}) {
    return (
            <article>
                <img src={src} alt={alt} />
                <p>{text}</p>
                <span>{label}</span>
                <h4>€{price},-</h4>
            </article>
    );
}

export default Product;