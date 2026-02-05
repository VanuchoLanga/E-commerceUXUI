import { Star, Filter, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Product } from '../data/products';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface ProductsListPageProps {
  products: Product[];
  onNavigate: (page: string, productId?: string) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductsListPage({ products, onNavigate, onAddToCart }: ProductsListPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'Todos os Produtos', count: products.length },
    { id: 'skincare', label: 'Cuidado Facial', count: products.filter(p => p.category === 'skincare').length },
    { id: 'haircare', label: 'Cuidado Capilar', count: products.filter(p => p.category === 'haircare').length },
    { id: 'bodycare', label: 'Cuidado Corporal', count: products.filter(p => p.category === 'bodycare').length }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Nossos Produtos
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Descubra a nossa linha completa de cosméticos naturais, 
            especialmente desenvolvidos para a beleza Moçambicana.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Procurar produtos..."
              className="pl-10"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition ${
                  selectedCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card hover:bg-muted border border-border'
                }`}
              >
                {category.label}
                <Badge 
                  className={`ml-2 ${
                    selectedCategory === category.id 
                      ? 'bg-primary-foreground/20 text-primary-foreground' 
                      : 'bg-muted'
                  }`}
                >
                  {category.count}
                </Badge>
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Mostrando {filteredProducts.length} {filteredProducts.length === 1 ? 'produto' : 'produtos'}
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2">Nenhum produto encontrado</h3>
            <p className="text-muted-foreground mb-6">
              Tente ajustar seus filtros ou busca
            </p>
            <Button onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}>
              Limpar Filtros
            </Button>
          </Card>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <Card key={product.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  {product.isLimited && (
                    <Badge className="absolute top-4 left-4 z-10 bg-destructive text-destructive-foreground">
                      Oferta Limitada
                    </Badge>
                  )}
                  {product.isBestSeller && (
                    <Badge className="absolute top-4 right-4 z-10 bg-accent text-accent-foreground">
                      Best Seller
                    </Badge>
                  )}
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80"
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Quick View on Hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button
                      variant="secondary"
                      onClick={() => onNavigate('product', product.id)}
                    >
                      Ver Detalhes
                    </Button>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div>
                    <Badge className="mb-2 text-xs" variant="outline">
                      {product.category === 'skincare' ? 'Facial' : 
                       product.category === 'haircare' ? 'Capilar' : 'Corporal'}
                    </Badge>
                    <h3 className="font-bold text-lg mb-1 line-clamp-1">{product.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{product.tagline}</p>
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
                      <span className="text-sm text-muted-foreground line-through">
                        {product.originalPrice} MT
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      className="flex-1 bg-primary hover:bg-primary/90"
                      onClick={() => onAddToCart(product)}
                    >
                      Adicionar
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => onNavigate('product', product.id)}
                    >
                      Ver
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Benefits Banner */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🌿</span>
            </div>
            <h3 className="font-bold mb-2">100% Natural</h3>
            <p className="text-sm text-muted-foreground">
              Ingredientes puros e naturais de África
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🚚</span>
            </div>
            <h3 className="font-bold mb-2">Entrega Rápida</h3>
            <p className="text-sm text-muted-foreground">
              2-3 dias úteis em Maputo e Matola
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💚</span>
            </div>
            <h3 className="font-bold mb-2">Garantia de Qualidade</h3>
            <p className="text-sm text-muted-foreground">
              Testado e aprovado por mulheres Moçambicanas
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
