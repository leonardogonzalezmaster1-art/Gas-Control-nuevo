import { useState, useEffect } from 'react';
import { Home, Package, Users, ShoppingCart, FileText, TrendingUp, Menu, X, Download } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { Inventario } from './components/Inventario';
import { Clientes } from './components/Clientes';
import { Ventas } from './components/Ventas';
import { ReportesVentas } from './components/ReportesVentas';
import { ReporteInventario } from './components/ReporteInventario';
import { ReporteGanancias } from './components/ReporteGanancias';

export type Tanque = {
  id: string;
  marca: string;
  peso: number;
  unidadPeso: 'lb' | 'kg';
  stock: number;
  precioCompra: number;
  precioVenta: number;
};

export type Cliente = {
  id: string;
  nombre: string;
  telefono: string;
  direccion: string;
};

export type Venta = {
  id: string;
  clienteId: string;
  tanqueId: string;
  cantidad: number;
  precioUnitario: number;
  total: number;
  fecha: string;
  ganancia: number;
};

export type AppData = {
  tanques: Tanque[];
  clientes: Cliente[];
  ventas: Venta[];
};

type View = 'dashboard' | 'inventario' | 'clientes' | 'ventas' | 'reportes-ventas' | 'reporte-inventario' | 'reporte-ganancias';

function App() {
  const [view, setView] = useState<View>('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [data, setData] = useState<AppData>({
    tanques: [],
    clientes: [],
    ventas: []
  });

  // Cargar datos del localStorage al iniciar
  useEffect(() => {
    const savedData = localStorage.getItem('gasInventoryData');
    if (savedData) {
      try {
        setData(JSON.parse(savedData));
      } catch (error) {
        console.error('Error al cargar datos:', error);
      }
    }
  }, []);

  // Guardar datos en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('gasInventoryData', JSON.stringify(data));
  }, [data]);

  // Detectar evento de instalación PWA
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('Usuario aceptó la instalación');
    }
    
    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };
  
  const menuItems = [
    { id: 'dashboard' as View, icon: Home, label: 'Inicio' },
    { id: 'inventario' as View, icon: Package, label: 'Inventario' },
    { id: 'clientes' as View, icon: Users, label: 'Clientes' },
    { id: 'ventas' as View, icon: ShoppingCart, label: 'Ventas' },
    { id: 'reportes-ventas' as View, icon: FileText, label: 'Reportes Ventas' },
    { id: 'reporte-inventario' as View, icon: FileText, label: 'Reporte Inventario' },
    { id: 'reporte-ganancias' as View, icon: TrendingUp, label: 'Reporte Ganancias' },
  ];

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <Dashboard data={data} />;
      case 'inventario':
        return <Inventario data={data} setData={setData} />;
      case 'clientes':
        return <Clientes data={data} setData={setData} />;
      case 'ventas':
        return <Ventas data={data} setData={setData} />;
      case 'reportes-ventas':
        return <ReportesVentas data={data} />;
      case 'reporte-inventario':
        return <ReporteInventario data={data} />;
      case 'reporte-ganancias':
        return <ReporteGanancias data={data} />;
      default:
        return <Dashboard data={data} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Install Prompt Banner */}
      {showInstallPrompt && (
        <div className="fixed top-0 left-0 right-0 bg-blue-600 text-white p-4 z-50 shadow-lg">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1">
              <Download className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">Instala GasControl en tu dispositivo</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleInstallClick}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-50 transition-colors"
              >
                Instalar
              </button>
              <button
                onClick={() => setShowInstallPrompt(false)}
                className="text-white hover:bg-blue-700 p-2 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="w-7 h-7" />
            <h1 className="font-bold text-lg">GasControl Nicaragua</h1>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setMenuOpen(false)}>
          <div className="bg-white w-64 h-full shadow-xl" onClick={(e) => e.stopPropagation()}>
            <nav className="p-4">
              <h2 className="text-gray-600 font-semibold mb-4">Menú</h2>
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setView(item.id);
                      setMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                      view === item.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="p-4 pb-20">
        {renderView()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex justify-around items-center py-2">
          {menuItems.slice(0, 4).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                  view === item.id
                    ? 'text-blue-600'
                    : 'text-gray-600'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;