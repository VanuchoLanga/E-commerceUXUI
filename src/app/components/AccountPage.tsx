import { User, Package, Heart, Settings, LogOut, Clock, CheckCircle2, Truck } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Product } from '../data/products';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Order {
  id: string;
  date: string;
  status: 'processing' | 'shipped' | 'delivered';
  total: number;
  items: { product: Product; quantity: number }[];
}

interface AccountPageProps {
  onNavigate: (page: string, productId?: string) => void;
  products: Product[];
}

export function AccountPage({ onNavigate, products }: AccountPageProps) {
  // Mock data - in real app this would come from backend
  const orders: Order[] = [
    {
      id: 'MZ3847',
      date: '2026-01-28',
      status: 'shipped',
      total: 3450,
      items: [
        { product: products[0], quantity: 2 },
        { product: products[2], quantity: 1 }
      ]
    },
    {
      id: 'MZ3721',
      date: '2026-01-15',
      status: 'delivered',
      total: 1900,
      items: [
        { product: products[1], quantity: 2 }
      ]
    }
  ];

  const wishlist = [products[3], products[4], products[5]];

  const getStatusInfo = (status: Order['status']) => {
    switch (status) {
      case 'processing':
        return { label: 'Processando', color: 'bg-yellow-500', icon: Clock };
      case 'shipped':
        return { label: 'Em Trânsito', color: 'bg-blue-500', icon: Truck };
      case 'delivered':
        return { label: 'Entregue', color: 'bg-green-500', icon: CheckCircle2 };
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-10 h-10 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Olá, Cliente!</h1>
              <p className="text-muted-foreground">Bem-vinda de volta à sua conta</p>
            </div>
          </div>
        </div>

        {/* Account Tabs */}
        <Tabs defaultValue="orders" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="orders" className="gap-2">
              <Package className="w-4 h-4" />
              <span className="hidden sm:inline">Meus Pedidos</span>
            </TabsTrigger>
            <TabsTrigger value="wishlist" className="gap-2">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Lista de Desejos</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2">
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Configurações</span>
            </TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">Meus Pedidos</h2>
              <p className="text-muted-foreground mb-6">
                Acompanhe o status dos seus pedidos e histórico de compras
              </p>
            </div>

            {orders.length === 0 ? (
              <Card className="p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Package className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-bold text-lg mb-2">Nenhum pedido ainda</h3>
                <p className="text-muted-foreground mb-6">
                  Comece a fazer compras e seus pedidos aparecerão aqui
                </p>
                <Button onClick={() => onNavigate('products')}>
                  Explorar Produtos
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {orders.map(order => {
                  const statusInfo = getStatusInfo(order.status);
                  const StatusIcon = statusInfo.icon;

                  return (
                    <Card key={order.id} className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-bold text-lg">Pedido #{order.id}</h3>
                            <Badge className={`${statusInfo.color} text-white`}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {statusInfo.label}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Realizado em {new Date(order.date).toLocaleDateString('pt-PT', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground mb-1">Total</p>
                          <p className="text-2xl font-bold text-primary">{order.total} MT</p>
                        </div>
                      </div>

                      <div className="space-y-3 mb-6">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                              <ImageWithFallback 
                                src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200&q=80"
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">{item.product.name}</p>
                              <p className="text-sm text-muted-foreground">
                                Quantidade: {item.quantity} × {item.product.price} MT
                              </p>
                            </div>
                            <p className="font-medium">{item.product.price * item.quantity} MT</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <Button variant="outline" className="flex-1">
                          Rastrear Pedido
                        </Button>
                        <Button variant="outline" className="flex-1">
                          Ver Detalhes
                        </Button>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          {/* Wishlist Tab */}
          <TabsContent value="wishlist" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">Lista de Desejos</h2>
              <p className="text-muted-foreground mb-6">
                Produtos que você salvou para comprar mais tarde
              </p>
            </div>

            {wishlist.length === 0 ? (
              <Card className="p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-bold text-lg mb-2">Sua lista está vazia</h3>
                <p className="text-muted-foreground mb-6">
                  Adicione produtos favoritos para acessá-los facilmente
                </p>
                <Button onClick={() => onNavigate('products')}>
                  Explorar Produtos
                </Button>
              </Card>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlist.map(product => (
                  <Card key={product.id} className="overflow-hidden group">
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <button
                        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition"
                      >
                        <Heart className="w-5 h-5 fill-primary text-primary" />
                      </button>
                      <ImageWithFallback 
                        src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80"
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="font-bold mb-1">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{product.tagline}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-primary">{product.price} MT</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            {product.originalPrice} MT
                          </span>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          className="flex-1 bg-primary hover:bg-primary/90"
                          onClick={() => onNavigate('product', product.id)}
                        >
                          Ver Produto
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">Configurações da Conta</h2>
              <p className="text-muted-foreground mb-6">
                Gerencie suas informações pessoais e preferências
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Informações Pessoais
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Nome</p>
                    <p className="font-medium">Cliente Exemplo</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-medium">cliente@exemplo.com</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Telefone</p>
                    <p className="font-medium">+258 84 123 4567</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Editar Informações
                </Button>
              </Card>

              <Card className="p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Package className="w-5 h-5 text-primary" />
                  Endereço de Entrega
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Endereço</p>
                    <p className="font-medium">Av. Julius Nyerere, 123</p>
                    <p className="font-medium">Maputo, Moçambique</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Editar Endereço
                </Button>
              </Card>

              <Card className="p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-primary" />
                  Preferências
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">Notificações por Email</p>
                      <p className="text-xs text-muted-foreground">Receber ofertas e novidades</p>
                    </div>
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">Notificações por SMS</p>
                      <p className="text-xs text-muted-foreground">Atualizações de pedidos</p>
                    </div>
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary" />
                  Programa de Fidelidade
                </h3>
                <div className="space-y-3">
                  <div className="text-center p-4 bg-primary/10 rounded-lg">
                    <p className="text-3xl font-bold text-primary mb-1">250</p>
                    <p className="text-sm text-muted-foreground">Pontos Acumulados</p>
                  </div>
                  <p className="text-xs text-center text-muted-foreground">
                    Ganhe 1 ponto a cada 100 MT em compras
                  </p>
                </div>
              </Card>
            </div>

            <Card className="p-6 border-destructive/50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold mb-1">Sair da Conta</h3>
                  <p className="text-sm text-muted-foreground">
                    Encerrar sessão neste dispositivo
                  </p>
                </div>
                <Button variant="destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sair
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
