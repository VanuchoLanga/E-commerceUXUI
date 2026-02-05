import { Star, ShoppingCart, Heart, Shield, Leaf, Truck, ArrowLeft, CheckCircle2, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Product, Review } from '../data/products';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface ProductPageProps {
  product: Product;
  reviews: Review[];
  relatedProducts: Product[];
  onNavigate: (page: string, productId?: string) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductPage({ product, reviews, relatedProducts, onNavigate, onAddToCart }: ProductPageProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <button 
          onClick={() => onNavigate('products')}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar aos Produtos
        </button>

        {/* Product Details */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted relative">
              {product.isLimited && (
                <Badge className="absolute top-6 left-6 z-10 bg-destructive text-destructive-foreground">
                  Oferta Limitada - Últimas Unidades!
                </Badge>
              )}
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1651740896477-467ea46b4fe5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center text-center p-4 bg-card rounded-lg border border-border">
                <Leaf className="w-6 h-6 text-accent mb-2" />
                <p className="text-xs">100% Natural</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-card rounded-lg border border-border">
                <Shield className="w-6 h-6 text-primary mb-2" />
                <p className="text-xs">Testado</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-card rounded-lg border border-border">
                <Truck className="w-6 h-6 text-accent mb-2" />
                <p className="text-xs">Entrega Rápida</p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <Badge className="mb-3 bg-accent text-accent-foreground">
                {product.category === 'skincare' ? 'Cuidado Facial' : 
                 product.category === 'haircare' ? 'Cuidado Capilar' : 'Cuidado Corporal'}
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">{product.name}</h1>
              <p className="text-xl text-primary font-medium mb-4">{product.tagline}</p>
              
              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i <= Math.floor(product.rating) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
                <span className="font-medium">{product.rating}</span>
                <span className="text-muted-foreground">({product.reviewCount} avaliações)</span>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Problems Solved */}
            <Card className="p-6 bg-secondary/30">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                Resolve Estes Problemas:
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.problems.map((problem, index) => (
                  <Badge key={index} variant="outline" className="bg-card">
                    {problem}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Skin Types */}
            <div>
              <h4 className="font-medium mb-2">Adequado para:</h4>
              <div className="flex flex-wrap gap-2">
                {product.skinTypes.map((type, index) => (
                  <Badge key={index} className="bg-accent/20 text-accent-foreground">
                    {type}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 py-4 border-y border-border">
              <span className="text-4xl font-bold text-primary">{product.price} MT</span>
              {product.originalPrice && (
                <>
                  <span className="text-2xl text-muted-foreground line-through">
                    {product.originalPrice} MT
                  </span>
                  <Badge className="bg-destructive text-destructive-foreground">
                    -{Math.round((1 - product.price/product.originalPrice) * 100)}%
                  </Badge>
                </>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div>
                <label className="block mb-2">Quantidade:</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border rounded-lg">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 hover:bg-muted transition"
                    >
                      -
                    </button>
                    <span className="px-6 py-2 border-x border-border min-w-[60px] text-center">
                      {quantity}
                    </span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 hover:bg-muted transition"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Em stock - Entrega em 2-3 dias
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  size="lg" 
                  className="flex-1 bg-primary hover:bg-primary/90"
                  onClick={() => {
                    for (let i = 0; i < quantity; i++) {
                      onAddToCart(product);
                    }
                  }}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Adicionar ao Carrinho
                </Button>
                <Button size="lg" variant="outline" className="px-6">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              <Button 
                size="lg" 
                variant="outline" 
                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Comprar Agora
              </Button>
            </div>
          </div>
        </div>

        {/* Product Details Accordion */}
        <Card className="p-6 md:p-8 mb-16">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="benefits">
              <AccordionTrigger className="text-lg font-bold">
                Benefícios do Produto
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 mt-4">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="ingredients">
              <AccordionTrigger className="text-lg font-bold">
                Ingredientes
              </AccordionTrigger>
              <AccordionContent>
                <p className="mt-4 leading-relaxed">{product.ingredients}</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="usage">
              <AccordionTrigger className="text-lg font-bold">
                Como Usar
              </AccordionTrigger>
              <AccordionContent>
                <p className="mt-4 leading-relaxed">{product.howToUse}</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq">
              <AccordionTrigger className="text-lg font-bold">
                Perguntas Frequentes
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 mt-4">
                  <div>
                    <p className="font-medium mb-1">Este produto é adequado para pele sensível?</p>
                    <p className="text-muted-foreground">Sim! Todos os nossos produtos são testados dermatologicamente e adequados para pele sensível.</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Quanto tempo para ver resultados?</p>
                    <p className="text-muted-foreground">A maioria das clientes nota melhorias visíveis em 2-3 semanas de uso regular.</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Posso usar durante a gravidez?</p>
                    <p className="text-muted-foreground">Todos os ingredientes são naturais e seguros. Recomendamos consultar seu médico.</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Card>

        {/* Reviews */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Avaliações de Clientes Verificadas
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {reviews.filter(r => r.productId === product.id).map(review => (
              <Card key={review.id} className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-bold text-primary">{review.author[0]}</span>
                    </div>
                    <div>
                      <p className="font-medium">{review.author}</p>
                      <p className="text-sm text-muted-foreground">{review.location}</p>
                    </div>
                  </div>
                  {review.verified && (
                    <Badge variant="outline" className="text-xs">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Verificada
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-1 text-yellow-500">
                  {[1,2,3,4,5].map(i => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i <= review.rating ? 'fill-current' : ''}`} 
                    />
                  ))}
                </div>

                <p className="text-muted-foreground leading-relaxed">"{review.comment}"</p>
                
                <p className="text-sm text-muted-foreground">
                  {new Date(review.date).toLocaleDateString('pt-PT', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Produtos Relacionados
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.slice(0, 3).map(relatedProduct => (
              <Card key={relatedProduct.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80"
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-bold mb-1">{relatedProduct.name}</h3>
                    <p className="text-sm text-muted-foreground">{relatedProduct.tagline}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-primary">{relatedProduct.price} MT</span>
                    {relatedProduct.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {relatedProduct.originalPrice} MT
                      </span>
                    )}
                  </div>

                  <Button 
                    className="w-full bg-primary hover:bg-primary/90"
                    onClick={() => onNavigate('product', relatedProduct.id)}
                  >
                    Ver Produto
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}