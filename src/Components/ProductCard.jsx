import {Card, Button} from 'react-bootstrap';
function ProductCard({name, price, description, image, inStock}) {
    function handleAddToCart(){
        alert("Product has been added to cart successfully");
    }
    function handleShowDetails(){
        alert(`product name: "${name}"`);
    }
    return(
        <Card style={{ width: '25rem', marginBottom: "30px"}} className='card'>
      <Card.Img variant="top" src={image} style={{height: "auto"  ,width: "90%" }}/>
      <hr style={{margin: "auto", width: "90%"}}/>
      <Card.Body>
        <Card.Title style={{fontSize: "30px", fontWeight: "bold", marginBottom: "0px!important"}}>{name}</Card.Title>
        <Card.Text style={{fontSize: "20px", fontWeight: "semi-bold",marginBottom: "0px!important"}}> {description}</Card.Text>
        <Card.Text style={{fontSize: "18px", fontWeight: "bold"}}>Price:{price}</Card.Text>
        <Card.Text > {inStock ? "In stock" : "Out of stock"}</Card.Text>
        <Button variant="primary" onClick={handleAddToCart} style={{marginRight: "10px" }}>Add to cart</Button>
      <Button variant="outline-primary" onClick={handleShowDetails} style={{}}>Show details</Button>
      </Card.Body>
    </Card>
    )
}

export default ProductCard