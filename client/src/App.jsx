import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [image, setImage] = useState(null)
  const [products, setProducts] = useState([])
  const [amount, setAmount] = useState('')
  const [paymentStatus, setPaymentStatus] = useState('')

  useEffect(() => {
    if (token) {
      fetchProducts()
    }
  }, [token])

  const handleRegister = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:5000/api/auth/register', { email, password })
      alert('User registered')
    } catch (err) {
      alert('Error registering')
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password })
      setToken(res.data.token)
      localStorage.setItem('token', res.data.token)
      alert('Logged in')
    } catch (err) {
      alert('Error logging in')
    }
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append('name', name)
    formData.append('price', price)
    formData.append('image', image)
    try {
      await axios.post('http://localhost:5000/api/products', formData, {
        headers: { Authorization: token }
      })
      alert('Product added')
      fetchProducts()
    } catch (err) {
      alert('Error adding product')
    }
  }

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products')
      setProducts(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handlePayment = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://localhost:5000/api/payment', { amount: parseFloat(amount) })
      setPaymentStatus(res.data.status)
    } catch (err) {
      setPaymentStatus('failed')
    }
  }

  const handleLogout = () => {
    setToken('')
    localStorage.removeItem('token')
  }

  return (
    <div className="App">
      <h1>MERN Practical</h1>
      {!token ? (
        <div>
          <h2>Register</h2>
          <form onSubmit={handleRegister}>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit">Register</button>
          </form>
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit">Login</button>
          </form>
        </div>
      ) : (
        <div>
          <button onClick={handleLogout}>Logout</button>
          <h2>Add Product</h2>
          <form onSubmit={handleAddProduct}>
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
            <input type="file" onChange={(e) => setImage(e.target.files[0])} required />
            <button type="submit">Add Product</button>
          </form>
          <h2>Products</h2>
          <ul>
            {products.map(product => (
              <li key={product._id}>
                <img src={`http://localhost:5000/${product.image}`} alt={product.name} width="100" />
                {product.name} - ${product.price}
              </li>
            ))}
          </ul>
          <h2>Mock Payment</h2>
          <form onSubmit={handlePayment}>
            <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required />
            <button type="submit">Pay</button>
          </form>
          {paymentStatus && <p>Payment Status: {paymentStatus}</p>}
        </div>
      )}
    </div>
  )
}

export default App
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
