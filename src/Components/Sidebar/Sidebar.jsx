import "../Sidebar/Sidebar.css"

function Sidebar() {
    return (
        <div className="sidebar-main-div">
            <p>Filters</p>

            <p className="text-muted">Category</p>

            <div className="list-items">
                <div className="d-flex "><input type="checkbox" /><label className="ms-3">Audio</label></div>

                <div className="d-flex">
                    <input type="checkbox" /><label className="ms-3">Wearables</label>
                </div>

                <div className="d-flex">
                    <input type="checkbox" /><label className="ms-3">Wearables</label>
                </div>
                <div className="d-flex">

                    <input type="checkbox" /><label className="ms-3">Computers</label>
                </div>

                <div className="d-flex">
                    <input type="checkbox" /><label className="ms-3">Footeware</label>
                </div>
                <div className="d-flex">

                    <input type="checkbox" /><label className="ms-3">Electronics</label>
                </div>

                <div className="d-flex">
                    <input type="checkbox" /><label className="ms-3">Home</label>
                </div>

                <p className="mt-5">Price Range</p>
                <input className="sidebar-range" type="range"/>

                <p>Availability</p>

                 <div className="d-flex">
                    <input type="checkbox" /><label className="ms-3">In Stock Only</label>
                </div>

            </div>
        </div>
    )
}

export default Sidebar
