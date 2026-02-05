import { Star, Shield, Leaf, Heart, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Product } from '../data/products';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  products: Product[];
  onNavigate: (page: string, productId?: string) => void;
  onAddToCart: (product: Product) => void;
}

export function HomePage({ products, onNavigate, onAddToCart }: HomePageProps) {
  const bestSellers = products.filter(p => p.isBestSeller);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary via-background to-muted py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-accent text-accent-foreground">
                Orgulhosamente Moçambicano 🇲🇿
              </Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Revele a Beleza Natural da Sua Pele Africana
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground">
                Cosméticos naturais feitos especialmente para a pele Moçambicana. 
                Ingredientes puros, resultados comprovados, beleza autêntica.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-lg"
                  onClick={() => onNavigate('products')}
                >
                  Descobrir Produtos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg">
                  Ver Ofertas
                </Button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-6 pt-4">
                <div>
                  <div className="flex items-center gap-1 text-yellow-500 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-sm text-muted-foreground">4.8/5 de 1,200+ clientes</p>
                </div>
                <div className="h-12 w-px bg-border"></div>
                <div>
                  <p className="font-bold text-lg">10,000+</p>
                  <p className="text-sm text-muted-foreground">Mulheres confiantes</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 p-8">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1669040084821-097235fe53ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Mulher africana com pele radiante"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-lg border border-border">
                <p className="text-sm text-muted-foreground">Produtos Naturais</p>
                <p className="font-bold text-2xl text-primary">100%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-medium">100% Natural</p>
                <p className="text-sm text-muted-foreground">Ingredientes puros</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="font-medium">Testado</p>
                <p className="text-sm text-muted-foreground">Pele Africana</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-medium">Cruelty-Free</p>
                <p className="text-sm text-muted-foreground">Sem testes em animais</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="font-medium">Resultados</p>
                <p className="text-sm text-muted-foreground">Comprovados</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Mais Vendidos</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Produtos Que as Moçambicanas Amam
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Os produtos mais escolhidos pelas nossas clientes. Qualidade comprovada, resultados reais.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestSellers.map(product => (
              <Card key={product.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  {product.isLimited && (
                    <Badge className="absolute top-4 left-4 z-10 bg-destructive text-destructive-foreground">
                      Oferta Limitada
                    </Badge>
                  )}
                  <ImageWithFallback 
                    src={`https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80`}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.tagline}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[1,2,3,4,5].map(i => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i <= Math.floor(product.rating) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">{product.price} MT</span>
                    {product.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        {product.originalPrice} MT
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      className="flex-1 bg-primary hover:bg-primary/90"
                      onClick={() => onAddToCart(product)}
                    >
                      Adicionar ao Carrinho
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => onNavigate('product', product.id)}
                    >
                      Ver Detalhes
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => onNavigate('products')}
            >
              Ver Todos os Produtos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-secondary/30 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Por Que Escolher Mamã África?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Somos mais do que uma marca de cosméticos. Somos uma celebração da beleza Moçambicana.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center space-y-4 hover:shadow-lg transition">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Feito para Nós</h3>
              <p className="text-muted-foreground">
                Produtos desenvolvidos especificamente para a pele e cabelo Africanos. 
                Testado em mulheres Moçambicanas, por mulheres Moçambicanas.
              </p>
            </Card>

            <Card className="p-8 text-center space-y-4 hover:shadow-lg transition">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                <Leaf className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold">Ingredientes Locais</h3>
              <p className="text-muted-foreground">
                Utilizamos ingredientes naturais Africanos como baobá, karité e moringa. 
                Apoiamos produtores locais e sustentabilidade.
              </p>
            </Card>

            <Card className="p-8 text-center space-y-4 hover:shadow-lg transition">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Comunidade</h3>
              <p className="text-muted-foreground">
                Mais de 10.000 mulheres já confiam em nós. 
                Junte-se à nossa comunidade de beleza natural e autoconfiança.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Depoimentos</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              O Que Dizem as Nossas Clientes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Amina Silva',
                location: 'Maputo',
                text: 'Produto maravilhoso! Minha pele nunca esteve tão radiante. Recomendo a todas as mulheres moçambicanas!',
                rating: 5
              },
              {
                name: 'Carolina Langa',
                location: 'Beira',
                text: 'Finalmente um produto feito para nós! Minhas manchas reduziram muito em apenas 3 semanas.',
                rating: 5
              },
              {
                name: 'Rosa Cossa',
                location: 'Nampula',
                text: 'Hidratante perfeito para o nosso clima. Não fica pesado e protege a pele o dia todo.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 space-y-4">
                <div className="flex items-center gap-1 text-yellow-500">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-bold text-primary">{testimonial.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pronta Para Transformar a Sua Pele?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de mulheres Moçambicanas que já descobriram 
            o poder da beleza natural Africana.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 text-lg"
            onClick={() => onNavigate('products')}
          >
            Começar Agora
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}