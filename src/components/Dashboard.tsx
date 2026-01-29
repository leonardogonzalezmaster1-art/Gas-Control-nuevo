import { TrendingUp, DollarSign, Package, Calendar } from 'lucide-react';
import type { AppData } from '../App';

type DashboardProps = {
  data: AppData;
};

export function Dashboard({ data }: DashboardProps) {
  const hoy = new Date().toISOString().split('T')[0];
  
  const ventasHoy = data.ventas.filter(v => v.fecha.startsWith(hoy));
  const totalVentasHoy = ventasHoy.reduce((sum, v) => sum + v.total, 0);
  const gananciasHoy = ventasHoy.reduce((sum, v) => sum + v.ganancia, 0);
  const totalStock = data.tanques.reduce((sum, t) => sum + t.stock, 0);

  const stats = [
    {
      title: 'Ventas del Día',
      value: `C$ ${totalVentasHoy.toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-green-500',
    },
    {
      title: 'Ganancias del Día',
      value: `C$ ${gananciasHoy.toFixed(2)}`,
      icon: TrendingUp,
      color: 'bg-blue-500',
    },
    {
      title: 'Total en Stock',
      value: totalStock.toString(),
      icon: Package,
      color: 'bg-purple-500',
    },
    {
      title: 'Ventas Hoy',
      value: ventasHoy.length.toString(),
      icon: Calendar,
      color: 'bg-orange-500',
    },
  ];

  const tanquesBajoStock = data.tanques.filter(t => t.stock < 5);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Panel de Control</h2>
        <p className="text-gray-600">Resumen del día: {new Date().toLocaleDateString('es-NI')}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-md p-5">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-xl`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alertas de Stock Bajo */}
      {tanquesBajoStock.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <h3 className="font-bold text-yellow-800 mb-3 flex items-center gap-2">
            <Package className="w-5 h-5" />
            Alertas de Stock Bajo
          </h3>
          <div className="space-y-2">
            {tanquesBajoStock.map(tanque => (
              <div key={tanque.id} className="flex justify-between items-center bg-white p-3 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">{tanque.marca}</p>
                  <p className="text-sm text-gray-600">{tanque.peso} {tanque.unidadPeso}</p>
                </div>
                <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {tanque.stock} en stock
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Últimas Ventas */}
      <div className="bg-white rounded-xl shadow-md p-5">
        <h3 className="font-bold text-gray-800 mb-4">Últimas Ventas</h3>
        {data.ventas.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No hay ventas registradas</p>
        ) : (
          <div className="space-y-3">
            {data.ventas.slice(-5).reverse().map(venta => {
              const cliente = data.clientes.find(c => c.id === venta.clienteId);
              const tanque = data.tanques.find(t => t.id === venta.tanqueId);
              return (
                <div key={venta.id} className="border border-gray-200 rounded-lg p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-gray-800">{cliente?.nombre || 'Cliente desconocido'}</p>
                      <p className="text-sm text-gray-600">{tanque?.marca || 'Tanque desconocido'} - {venta.cantidad} unidad(es)</p>
                    </div>
                    <p className="font-bold text-blue-600">C$ {venta.total.toFixed(2)}</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    {new Date(venta.fecha).toLocaleString('es-NI')}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
