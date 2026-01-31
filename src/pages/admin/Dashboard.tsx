import { Link } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Menu, Package, FolderTree } from 'lucide-react';

const dashboardItems = [
  {
    href: '/admin/setores',
    title: 'Setores',
    description: 'Gerencie os setores de produtos (Madeireira, Moveleira, etc.)',
    icon: FolderTree,
  },
  {
    href: '/admin/produtos',
    title: 'Produtos',
    description: 'Gerencie produtos com imagens, especificações e características',
    icon: Package,
  },
  {
    href: '/admin/menus',
    title: 'Menus',
    description: 'Configure os menus de navegação (Navbar, Footer, etc.)',
    icon: Menu,
  },
];

const Dashboard = () => {
  return (
    <AdminLayout title="Dashboard">
      <div className="grid gap-6 md:grid-cols-2">
        {dashboardItems.map((item) => (
          <Link key={item.href} to={item.href}>
            <Card className="h-full transition-colors hover:bg-muted/50">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{item.description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
