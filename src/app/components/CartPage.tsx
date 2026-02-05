import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShieldCheck, CreditCard, Truck } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Product } from '../data/products';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartPageProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, change: number) => void;
  onRemoveItem: (productId: string) => void;
  onNavigate: (page: string) => void;
}

export function CartPage({ cart, onUpdateQuantity, onRemoveItem, onNavigate }: CartPageProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [paymentMethod, setPaymentMethod] = useState('mpesa');

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 2000 ? 0 : 150;
  const total = subtotal + shipping;

  if (checkoutStep === 'success') {
    return (
      <div className="min-h-screen py-16">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-12 h-12 text-accent" />
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Pedido Confirmado! 🎉
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8">
            Seu pedido #MZ{Math.floor(Math.random() * 10000)} foi recebido com sucesso. 
            Enviaremos atualizações por SMS e email.
          </p>

          <Card className="p-6 mb-8 text-left">
            <h3 className="font-bold mb-4">Detalhes do Pedido</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal:</span>
                <span>{subtotal} MT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Entrega:</span>
                <span>{shipping === 0 ? 'Grátis' : `${shipping} MT`}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
                <span>Total:</span>
                <span className="text-primary">{total} MT</span>
              </div>
            </div>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => onNavigate('home')}>
              Voltar à Loja
            </Button>
            <Button size="lg" variant="outline" onClick={() => onNavigate('account')}>
              Ver Meus Pedidos
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (checkoutStep === 'checkout') {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Finalizar Compra</h1>
            <div className="flex items-center gap-2 text-sm">
              <button 
                onClick={() => setCheckoutStep('cart')}
                className="text-muted-foreground hover:text-primary"
              >
                Carrinho
              </button>
              <span className="text-muted-foreground">/</span>
              <span className="text-primary">Pagamento</span>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="mb-12">
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  1
                </div>
                <span className="hidden sm:inline">Carrinho</span>
              </div>
              <div className="h-px bg-primary w-12 md:w-24"></div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  2
                </div>
                <span className="hidden sm:inline">Pagamento</span>
              </div>
              <div className="h-px bg-border w-12 md:w-24"></div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
                  3
                </div>
                <span className="hidden sm:inline">Confirmação</span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Delivery Info */}
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6">Informações de Entrega</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">Nome *</Label>
                    <Input id="firstName" placeholder="Seu nome" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Apelido *</Label>
                    <Input id="lastName" placeholder="Seu apelido" />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="phone">Telefone *</Label>
                    <Input id="phone" type="tel" placeholder="+258 XX XXX XXXX" />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="seu@email.com" />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="address">Endereço *</Label>
                    <Input id="address" placeholder="Rua, número, bairro" />
                  </div>
                  <div>
                    <Label htmlFor="city">Cidade *</Label>
                    <Input id="city" placeholder="Maputo" />
                  </div>
                  <div>
                    <Label htmlFor="province">Província *</Label>
                    <Input id="province" placeholder="Maputo" />
                  </div>
                </div>
              </Card>

              {/* Payment Method */}
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6">Método de Pagamento</h2>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 border border-border rounded-lg p-4 hover:border-primary transition">
                      <RadioGroupItem value="mpesa" id="mpesa" />
                      <Label htmlFor="mpesa" className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">M-Pesa</span>
                          <span className="text-sm text-muted-foreground">Pagamento móvel</span>
                        </div>
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-3 border border-border rounded-lg p-4 hover:border-primary transition">
                      <RadioGroupItem value="emola" id="emola" />
                      <Label htmlFor="emola" className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">e-Mola</span>
                          <span className="text-sm text-muted-foreground">Pagamento móvel</span>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 border border-border rounded-lg p-4 hover:border-primary transition">
                      <RadioGroupItem value="delivery" id="delivery" />
                      <Label htmlFor="delivery" className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Pagamento na Entrega</span>
                          <span className="text-sm text-muted-foreground">Dinheiro</span>
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>

                <div className="mt-6 p-4 bg-accent/10 rounded-lg flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium mb-1">Pagamento 100% Seguro</p>
                    <p className="text-muted-foreground">
                      Seus dados estão protegidos. Usamos criptografia de ponta a ponta.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-6">Resumo do Pedido</h2>
                
                <div className="space-y-4 mb-6">
                  {cart.map(item => (
                    <div key={item.product.id} className="flex gap-3">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <ImageWithFallback 
                          src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200&q=80"
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{item.product.name}</p>
                        <p className="text-sm text-muted-foreground">Qtd: {item.quantity}</p>
                        <p className="text-sm font-medium text-primary">
                          {item.product.price * item.quantity} MT
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 py-4 border-y border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{subtotal} MT</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Entrega</span>
                    <span>{shipping === 0 ? <Badge className="text-xs">Grátis</Badge> : `${shipping} MT`}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center py-4 mb-6">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-2xl text-primary">{total} MT</span>
                </div>

                <Button 
                  size="lg" 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => setCheckoutStep('success')}
                >
                  Confirmar Pedido
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4" />
                    <span>Entrega em 2-3 dias úteis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Compra 100% segura</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Cart view
  if (cart.length === 0) {
    return (
      <div className="min-h-screen py-16">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-12 h-12 text-muted-foreground" />
          </div>
          
          <h1 className="text-3xl font-bold mb-4">Seu Carrinho Está Vazio</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Adicione produtos incríveis para começar suas compras!
          </p>

          <Button size="lg" onClick={() => onNavigate('products')}>
            Ver Produtos
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold mb-8">Meu Carrinho ({cart.length})</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <Card key={item.product.id} className="p-6">
                <div className="flex gap-6">
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200&q=80"
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-4 mb-2">
                      <div>
                        <h3 className="font-bold mb-1">{item.product.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.product.tagline}</p>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-muted-foreground hover:text-destructive transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-border rounded-lg">
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="px-3 py-2 hover:bg-muted transition"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-2 border-x border-border min-w-[50px] text-center">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="px-3 py-2 hover:bg-muted transition"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">
                          {item.product.price * item.quantity} MT
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-sm text-muted-foreground">
                            {item.product.price} MT cada
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Resumo</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{subtotal} MT</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Entrega</span>
                  <span>
                    {shipping === 0 ? (
                      <Badge className="text-xs">Grátis</Badge>
                    ) : (
                      `${shipping} MT`
                    )}
                  </span>
                </div>
                {subtotal < 2000 && (
                  <p className="text-xs text-muted-foreground">
                    Adicione {2000 - subtotal} MT para entrega grátis!
                  </p>
                )}
              </div>

              <div className="flex justify-between items-center py-4 mb-6 border-t border-border">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-2xl text-primary">{total} MT</span>
              </div>

              <Button 
                size="lg" 
                className="w-full bg-primary hover:bg-primary/90 mb-4"
                onClick={() => setCheckoutStep('checkout')}
              >
                Finalizar Compra
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button 
                size="lg" 
                variant="outline" 
                className="w-full"
                onClick={() => onNavigate('products')}
              >
                Continuar Comprando
              </Button>

              <div className="mt-6 p-4 bg-accent/10 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                  <span className="font-medium text-sm">Compra Segura</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Entrega garantida em 2-3 dias úteis para Maputo e Matola
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
