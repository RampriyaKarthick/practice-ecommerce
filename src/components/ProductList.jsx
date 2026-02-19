
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import "../assets/App.css";
import { Commet } from 'react-loading-indicators';
import useFetch from './custom-hook/useFetch';
const ProductList = () => {

  // const [products, setProducts] = useState([]);
  // const [error, setError] = useState("");
  // const [loading, setLoading]= useState(true);

//   useEffect(() => {
//     fetch("http://localhost:4000/products")
//      .then((res) => {
//   if (!res.ok) {
//     throw new Error("Failed to fetch products");
//   }
//   return res.json();
// })
//       .then((data) => {
//         console.log(data);
//         setProducts(data[0].data); 
//       })
//       .catch((err) => {
//         setError(err.message);
//       })
//       .finally(() => setLoading(false));
//   }, []);

let{products,error,loading} = useFetch('https://fakestoreapi.com/products');

  if (loading) {
    return <div className="loading-indicator">
      <Commet color="#5c71b7" size="medium" text="" textColor=""  />
    </div>
  }
else{
 return (
    <div>
      <section className="products">

       
        {error  ? (
          <h1>{error}</h1>
        ) : (
          products.map((product) => (
            <Card
              key={product.id}
              style={{ width: "18rem" }}
              className="product"
            >
              <center>
                <Card.Img
                  variant="top"
                  src={product.image}
                  style={{ width: "9rem" }}
                />
              </center>

              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text style={{ overflow: "scroll", height: "100px" }}>
                  {product.description}
                </Card.Text>
              </Card.Body>

              <Card.Footer className="text-muted">
                <Card.Text>${product.price}</Card.Text>
                <Button variant="primary">Add to cart</Button>
              </Card.Footer>
            </Card>
          ))
        )}

      </section>
    </div>
  );
}
 
};

export default ProductList;
