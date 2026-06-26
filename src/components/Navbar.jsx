import { Link } from "react-router-dom";
function Navbar(){
    return(
        <nav
        style={{
            padding: "20px",
            borderBottom:"2px solid #ddd"
         }}
         >

            <h1 style={{
                textAlign: "center",
                marginBottom: "20px"
            }}
            >📚 Book Management 📚 </h1>

            <div style={{
                display: "flex",
                 justifyContent: "center",
                 gap: "40px",
                 fontSize: "24px",
                 fontWeight: "bold"
            }}
            >

            </div>

            <div>
                <Link to="/books">Books</Link>

                {" | "}

                <Link to="/books">authors</Link>

                {" | "}

                <Link to="/books">categories</Link>

                {" | "}

            </div>

        </nav>
    );

}

export default Navbar;