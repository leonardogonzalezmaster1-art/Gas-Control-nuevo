import { useState } from 'react';
import { TrendingUp, Download, Calendar, DollarSign } from 'lucide-react';
import type { AppData } from '../App';

type ReporteGananciasProps = {
  data: AppData;
};

export function ReporteGanancias({ data }: ReporteGananciasProps) {
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');

  const ventasFiltradas = data.ventas.filter(venta => {
    const fechaVenta = venta.fecha.split('T')[0];
    if (fechaInicio && fechaVenta < fechaInicio) return false;
    if (fechaFin && fechaVenta > fechaFin) return false;
    return true;
  });

  const totalGanancias = ventasFiltradas.reduce((sum, v) => sum + v.ganancia, 0);
  const totalVentas = ventasFiltradas.reduce((sum, v) => sum + v.total, 0);
  const totalCostos = totalVentas - totalGanancias;
  const margenPromedio = totalVentas > 0 ? (totalGanancias / totalVentas * 100) : 0;

  // Agrupar ganancias por día
  const gananciasPorDia = ventasFiltradas.reduce((acc, venta) => {
    const fecha = venta.fecha.split('T')[0];
    if (!acc[fecha]) {
      acc[fecha] = { ganancia: 0, ventas: 0, costos: 0 };
    }
    acc[fecha].ganancia += venta.ganancia;
    acc[fecha].ventas += venta.total;
    acc[fecha].costos += (venta.total - venta.ganancia);
    return acc;
  }, {} as Record<string, { ganancia: number; ventas: number; costos: number }>);

  // Ganancias por producto
  const gananciasPorProducto = ventasFiltradas.reduce((acc, venta) => {
    if (!acc[venta.tanqueId]) {
      acc[venta.tanqueId] = { ganancia: 0, cantidad: 0, ventas: 0 };
    }
    acc[venta.tanqueId].ganancia += venta.ganancia;
    acc[venta.tanqueId].cantidad += venta.cantidad;
    acc[venta.tanqueId].ventas += 1;
    return acc;
  }, {} as Record<string, { ganancia: number; cantidad: number; ventas: number }>);

  const exportarExcel = () => {
    let csv = 'Fecha,Total Ventas,Total Costos,Ganancia,Margen %\n';
    
    Object.entries(gananciasPorDia).sort((a, b) => b[0].localeCompare(a[0])).forEach(([fecha, datos]) => {
      const margen = (datos.ganancia / datos.ventas * 100).toFixed(2);
      csv += `"${fecha}",${datos.ventas},${datos.costos},${datos.ganancia},${margen}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `reporte_ganancias_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const exportarPDF = () => {
    alert('Exportación a PDF: Esta funcionalidad requiere una librería de generación de PDFs. En un entorno real, se usaría jsPDF o similar.');
  };

  const hoy = new Date().toISOString().split('T')[0];
  const ventasHoy = data.ventas.filter(v => v.fecha.startsWith(hoy));
  const gananciasHoy = ventasHoy.reduce((sum, v) => sum + v.ganancia, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <TrendingUp className="w-7 h-7 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">Reporte de Ganancias</h2>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Filtrar por Período
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Fecha Inicio
            </label>
            <input
              type="date"
              value={fechaInicio}
              onChange={(e) => setFechaInicio(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Fecha Fin
            </label>
            <input
              type="date"
              value={fechaFin}
              onChange={(e) => setFechaFin(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        {(fechaInicio || fechaFin) && (
          <button
            onClick={() => {
              setFechaInicio('');
              setFechaFin('');
            }}
            className="mt-3 text-blue-600 text-sm hover:underline"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Resumen General */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md p-5 text-white">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-blue-100 text-sm mb-1">Ganancia del Día</p>
              <p className="text-3xl font-bold">C$ {gananciasHoy.toFixed(2)}</p>
            </div>
            <DollarSign className="w-8 h-8 text-blue-200" />
          </div>
          <p className="text-blue-100 text-xs">{new Date().toLocaleDateString('es-NI')}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-md p-5 text-white">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-green-100 text-sm mb-1">Ganancia Total del Período</p>
              <p className="text-3xl font-bold">C$ {totalGanancias.toFixed(2)}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-200" />
          </div>
          <p className="text-green-100 text-xs">
            {ventasFiltradas.length} venta(s)
          </p>
        </div>
      </div>

      {/* Métricas Adicionales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm mb-1">Total Ventas</p>
          <p className="text-2xl font-bold text-gray-800">C$ {totalVentas.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm mb-1">Total Costos</p>
          <p className="text-2xl font-bold text-red-600">C$ {totalCostos.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm mb-1">Margen Promedio</p>
          <p className="text-2xl font-bold text-blue-600">{margenPromedio.toFixed(1)}%</p>
        </div>
      </div>

      {/* Botones de Exportación */}
      <div className="flex gap-3">
        <button
          onClick={exportarPDF}
          disabled={ventasFiltradas.length === 0}
          className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-red-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          <Download className="w-5 h-5" />
          Exportar PDF
        </button>
        <button
          onClick={exportarExcel}
          disabled={ventasFiltradas.length === 0}
          className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          <Download className="w-5 h-5" />
          Exportar Excel
        </button>
      </div>

      {/* Ganancias por Día */}
      <div className="bg-white rounded-xl shadow-md p-5">
        <h3 className="font-bold text-gray-800 mb-4">Ganancias por Día</h3>
        {Object.keys(gananciasPorDia).length === 0 ? (
          <p className="text-gray-500 text-center py-8">No hay datos en el período seleccionado</p>
        ) : (
          <div className="space-y-3">
            {Object.entries(gananciasPorDia).sort((a, b) => b[0].localeCompare(a[0])).map(([fecha, datos]) => {
              const margen = (datos.ganancia / datos.ventas * 100);
              return (
                <div key={fecha} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-bold text-gray-800">
                        {new Date(fecha + 'T00:00:00').toLocaleDateString('es-NI', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                    <p className="font-bold text-xl text-green-600">C$ {datos.ganancia.toFixed(2)}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <p className="text-gray-600">Ventas</p>
                      <p className="font-semibold text-gray-800">C$ {datos.ventas.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Costos</p>
                      <p className="font-semibold text-red-600">C$ {datos.costos.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Margen</p>
                      <p className="font-semibold text-blue-600">{margen.toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Ganancias por Producto */}
      <div className="bg-white rounded-xl shadow-md p-5">
        <h3 className="font-bold text-gray-800 mb-4">Ganancias por Producto</h3>
        {Object.keys(gananciasPorProducto).length === 0 ? (
          <p className="text-gray-500 text-center py-8">No hay datos disponibles</p>
        ) : (
          <div className="space-y-3">
            {Object.entries(gananciasPorProducto)
              .sort((a, b) => b[1].ganancia - a[1].ganancia)
              .map(([tanqueId, datos]) => {
                const tanque = data.tanques.find(t => t.id === tanqueId);
                return (
                  <div key={tanqueId} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-gray-800">{tanque?.marca || 'Producto desconocido'}</p>
                        <p className="text-sm text-gray-600">
                          {tanque?.peso} {tanque?.unidadPeso}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {datos.cantidad} unidad(es) vendidas en {datos.ventas} venta(s)
                        </p>
                      </div>
                      <p className="font-bold text-xl text-green-600">C$ {datos.ganancia.toFixed(2)}</p>
                    </div>
                    <div className="mt-2 pt-2 border-t border-gray-200">
                      <p className="text-sm text-gray-600">
                        Ganancia promedio por unidad: 
                        <span className="font-semibold text-blue-600 ml-2">
                          C$ {(datos.ganancia / datos.cantidad).toFixed(2)}
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
