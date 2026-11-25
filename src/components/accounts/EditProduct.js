
import axios from "axios";
import { useEffect, useState } from "react";
import API_URL from "../../config";
import { useNavigate, useParams } from "react-router-dom";

function EditProduct(props) {
   const navigate = useNavigate()
  const [product, setProduct] = useState({
    name: "",
    price: "",
    id_category: "",
    id_brand: "",
    status: "0",
    sale: "",
    company: "",
    image: [],
    detail: "",
  });

  const [err, setErrs] = useState({});
  const [brand, setBrand] = useState([]);
  const [category, setCategory] = useState([]);
  const [img, setImg] = useState([]);
  const [imgCheck, setImgCheck] = useState([]);

  const { id } = useParams();
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get(`${API_URL}/api/account/edit-product/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      })
      .then((res) => {
        console.log(res.data);

        setProduct(res.data.product);

        setCategory(res.data.category);
        setBrand(res.data.brand);
      })
      .catch((err) => console.log(err));
  }, [id, token]);

  function handleInput(e) {
    const name = e.target.name;
    const value = e.target.value;

    setProduct((state) => ({
      ...state,
      [name]: value,
    }));
  }

  const handleFile = (e) => {
    const files = Array.from(e.target.files);

    setImg(files);
  };

  function handleCheck(e) {
    const value = e.target.value;
    const checked = e.target.checked;

    if (checked) {
      setImgCheck((state) => [...state, value]);
    } else {
      setImgCheck((state) =>
        state.filter((item) => item !== value)
      );
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
   
    const errorsSubmit = {};

    if (product.name === "") {
      errorsSubmit.name = "Vui lòng nhập tên sản phẩm";
    }

    if (product.price === "") {
      errorsSubmit.price = "Vui lòng nhập giá sản phẩm";
    }

    if (product.id_category === "") {
      errorsSubmit.id_category = "Vui lòng chọn Category";
    }

    if (product.id_brand === "") {
      errorsSubmit.id_brand = "Vui lòng chọn Brand";
    }

    if (product.status === "1" && product.sale === "") {
      errorsSubmit.sale = "Vui lòng nhập giá sale";
    }

    if (product.company === "") {
      errorsSubmit.company = "Vui lòng nhập Company";
    }

    if (product.detail === "") {
      errorsSubmit.detail = "Vui lòng nhập chi tiết sản phẩm";
    }

    setErrs(errorsSubmit);

    const totalImage =
      product.image.length - imgCheck.length + img.length;

    if (totalImage > 3) {
      alert("Tổng số hình ảnh không được vượt quá 3");
      return;
    }

    const formData = new FormData();
    formData.append("id", id);
    formData.append("name", product.name);
    formData.append("price", product.price);
    formData.append("id_category", product.id_category);
    formData.append("id_brand", product.id_brand);
    formData.append("status", product.status);
    formData.append("sale", product.sale);
    formData.append("company", product.company);
    formData.append("detail", product.detail);

    img.forEach((file) => {
      formData.append("image[]", file);
    });

    imgCheck.forEach((image) => {
      formData.append("avatarCheckBox[]", image);
    });

    const url = `${API_URL}/api/account/update-product/${id}`;

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    };

    axios
      .post(url, formData, config)
      .then((res) => {
        console.log(res.data);

        if (res.data.success) {
          alert("Cập nhật sản phẩm thành công!");
          navigate("/account/product")
        }
      })
      .catch(err => console.log(err))
  }

  return (
    <>
      <div className="col-sm-9">
        <div className="blog-post-area">
          <h2 className="title text-center">Edit Product</h2>

          <div className="signup-form">
            <h2>Update Product</h2>

            <form onSubmit={handleSubmit}>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                placeholder="Name"
                name="name"
                id="name"
                value={product.name}
                onChange={handleInput}
              />
              {err.name && <p>{err.name}</p>}

              <label htmlFor="price">Price</label>
              <input
                type="number"
                placeholder="Price"
                name="price"
                id="price"
                value={product.price}
                onChange={handleInput}
              />
              {err.price && <p>{err.price}</p>}

              <label htmlFor="id_category">Category</label>
              <select
                name="id_category"
                id="id_category"
                value={product.id_category}
                onChange={handleInput}
              >
                <option value="">Select Category</option>

                {category.map((ct) => (
                  <option value={ct.id} key={ct.id}>
                    {ct.name}
                  </option>
                ))}
              </select>
              {err.id_category && <p>{err.id_category}</p>}

              <label htmlFor="id_brand">Brand</label>
              <select
                name="id_brand"
                id="id_brand"
                value={product.id_brand}
                onChange={handleInput}
              >
                <option value="">Select Brand</option>

                {brand.map((br) => (
                  <option value={br.id} key={br.id}>
                    {br.name}
                  </option>
                ))}
              </select>
              {err.id_brand && <p>{err.id_brand}</p>}

              <label htmlFor="status">Status</label>
              <select
                name="status"
                id="status"
                value={product.status}
                onChange={handleInput}
              >
                <option value="0">New</option>
                <option value="1">Sale</option>
              </select>

              {product.status === "1" && (
                <div id="sale-box">
                  <label htmlFor="sale">Giá sale (%)</label>
                  <input
                    type="number"
                    name="sale"
                    id="sale"
                    placeholder="Nhập giá sale"
                    value={product.sale}
                    onChange={handleInput}
                  />
                  {err.sale && <p>{err.sale}</p>}
                </div>
              )}

              {/* Company */}
              <label htmlFor="company">Company</label>
              <input
                type="text"
                placeholder="Company"
                name="company"
                id="company"
                value={product.company}
                onChange={handleInput}
              />
              {err.company && <p>{err.company}</p>}

              <label htmlFor="files">Select files:</label>
              <input
                type="file"
                id="files"
                name="image[]"
                multiple
                onChange={handleFile}
              />

              <br />
              <br />

              <div style={{ display: "flex", gap: "15px" }}>
                {product.image &&
                  product.image.map((image, index) => (
                    <div key={index}>
                      <img
                        src={`${API_URL}/user/images/product-details/${image}`}
                        width="80"
                        height="80"
                        alt=""
                      />

                      <div>
                        <input
                          type="checkbox"
                          name="avatarCheckBox[]"
                          value={image}
                          checked={imgCheck.includes(image)}
                          onChange={handleCheck}
                        />

                        <label>Xóa ảnh</label>
                      </div>
                    </div>
                  ))}
              </div>

              {/* Detail */}
              <label htmlFor="detail">Detail</label>
              <textarea
                name="detail"
                id="detail"
                placeholder="Nhập chi tiết sản phẩm"
                value={product.detail}
                onChange={handleInput}
              />
              {err.detail && <p>{err.detail}</p>}

              <button type="submit" className="btn btn-default">
                Update Product
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default EditProduct;
