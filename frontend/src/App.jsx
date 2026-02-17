import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Layout, Loader } from './components/ui/Layout'
import { Cart } from './components/ui/Cart'
import { Home } from './pages/Home'
import { CategoryPage } from './pages/CategoryPage'
import { Checkout } from './pages/Checkout'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { TermsConditions } from './pages/TermsConditions'
import { HelpContact } from './pages/HelpContact'
import { AboutUs } from './pages/AboutUs'

function App() {
  return (
    <Router>
      <Loader />
      <Cart />
      <Layout>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/help" element={<HelpContact />} />
          <Route path="/about" element={<AboutUs />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
