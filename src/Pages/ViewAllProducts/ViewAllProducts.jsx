import { useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import { products } from "../../Scripts";
import "../ViewAllProducts/ViewAllProducts.css";

function ViewAllProducts() {

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    const totalPages = Math.ceil(products.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentProducts = products.slice(startIndex, startIndex + itemsPerPage);

    const[selectedProduct,setSelectedProduct]=useState(null);

    return (
        <div className="row">
            <div className="col-sm-3">
                <Sidebar />
            </div>

            <div className="col-sm-9">
                <div className="card p-3">
                    <p className="view-all-prod-head">View All Products</p>
                    <p className="text-muted">
                        Showing {currentProducts.length} of {products.length} products
                    </p>

                    <div className="row">
                        {currentProducts.map(product => (
                            <div className="col-sm-4 mb-3" key={product.id}>
                                <div className="card h-100" onClick={()=>setSelectedProduct(product)} style={{cursor:"pointer"}}>
                                    <img
                                        src={product.image}
                                        className="card-img-top"
                                        alt={product.name}
                                        style={{ height: "150px", objectFit: "cover" }}
                                    />
                                    <div className="card-body">
                                        <h6>{product.name}</h6>

                                        <p className={product.inStock ? "text-success" : "text-danger"}>
                                            {product.inStock ? "In Stock" : "Out of Stock"}
                                        </p>
                                    </div>
                                    <div className="card-footer d-flex justify-content-between">
                                        <div>
                                            <p>₹{product.price}</p>
                                        </div>
                                        <div>
                                            <button className="btn btn-info" onClick={(e)=>{
                                                e.stopPropagation();
                                                console.log("cart added",product)
                                            }}>Add</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>


                    <div className="d-flex justify-content-center align-items-center mt-3">
                        <button
                            className="btn btn-secondary me-2"
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(p => p - 1)}
                        >
                            Previous
                        </button>

                        <span>Page {currentPage} of {totalPages}</span>

                        <button
                            className="btn btn-secondary ms-2"
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(p => p + 1)}
                        >
                            Next
                        </button>
                    </div>

                    {selectedProduct && (
                        <div className="modal fade show d-block">
                           <div className="modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <div className="modal-title">Shopping Cart</div>
<button className="btn" onClick={() => setSelectedProduct(null)}>x</button>
                                </div>

                                <div className="modal-body">
                                    <div className="card">
                                        <div className="card-body d-flex">
                                          <div>
                                                <img  className="modal-img" src={selectedProduct.image}/>
                                          </div>
                                          <div className="prod-title">{selectedProduct.name}</div>
                                          <div className="ms-5">₹{selectedProduct.price}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="footer">
                                      <div className="d-flex justify-content-evenly">
                                            <p>Total</p>
                                            <p>₹{selectedProduct.price}</p>
                                      </div>
                                   <div className="button-center">
                              
                                     <button className="btn btn-primary modal-footer-btn-checkout">Checkout</button>
                                   </div>
                                </div>
                            </div>
                           </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default ViewAllProducts;
