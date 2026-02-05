import { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ProductsListPage } from './components/ProductsListPage';
import { ProductPage } from './components/ProductPage';
import { CartPage } from './components/CartPage';
import { AccountPage } from './components/AccountPage';
import { ChatAssistant } from './components/ChatAssistant';
import { Footer } from './components/Footer';
import { products, reviews, Product } from './data/products';

interface CartItem {
  product: Product;
  quantity: number;
}

type Page = 'home' | 'products' | 'product' | 'cart' | 'account';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleNavigate = (page: string, productId?: string) => {
    setCurrentPage(page as Page);
    if (productId) {
      setSelectedProductId(productId);
    }
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      return [...prevCart, { product, quantity: 1 }];
    });

    // Show feedback (in a real app, this would be a toast notification)
    console.log(`${product.name} adicionado ao carrinho!`);
  };

  const handleUpdateQuantity = (productId: string, change: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.product.id === productId) {
          const newQuantity = item.quantity + change;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const selectedProduct = selectedProductId 
    ? products.find(p => p.id === selectedProductId)
    : null;

  const relatedProducts = selectedProduct
    ? products.filter(p => 
        p.id !== selectedProduct.id && 
        (p.category === selectedProduct.category || p.isBestSeller)
      )
    : [];

  const productReviews = selectedProductId
    ? reviews.filter(r => r.productId === selectedProductId)
    : [];

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onNavigate={handleNavigate} 
        cartItemCount={cartItemCount}
        currentPage={currentPage}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            products={products}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'products' && (
          <ProductsListPage
            products={products}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'product' && selectedProduct && (
          <ProductPage
            product={selectedProduct}
            reviews={productReviews}
            relatedProducts={relatedProducts}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'cart' && (
          <CartPage
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'account' && (
          <AccountPage
            onNavigate={handleNavigate}
            products={products}
          />
        )}
      </main>

      <Footer />

      {/* Floating Chat Assistant */}
      <ChatAssistant />
    </div>
  );
}
