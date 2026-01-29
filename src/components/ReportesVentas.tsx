import { useState } from 'react';
import { FileText, Download, Calendar } from 'lucide-react';
import type { AppData } from '../App';

type ReportesVentasProps = {
  data: AppData;
};

export function ReportesVentas({ data }: ReportesVentasProps) {
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');

  const ventasFiltradas = data.ventas.filter(venta => {
    const fechaVenta = venta.fecha.split('T')[0];
    if (fechaInicio && fechaVenta < fechaInicio) return false;
    if (fechaFin && fechaVenta > fechaFin) return false;
    return true;
  });

  const totalVentas = ventasFiltradas.reduce((sum, v) => sum + v.total, 0);
  const totalGanancias = ventasFiltradas.reduce((sum, v) => sum + v.ganancia, 0);

  // Agrupar ventas por día
  const ventasPorDia = ventasFiltradas.reduce((acc, venta) => {
    const fecha = venta.fecha.split('T')[0];
    if (!acc[fecha]) {
      acc[fecha] = { ventas: 0, total: 0, cantidad: 0 };
    }
    acc[fecha].ventas += 1;
    acc[fecha].total += venta.total;
    acc[fecha].cantidad += venta.cantidad;
    return acc;
  }, {} as Record<string, { ventas: number; total: number; cantidad: number }>);

  const exportarPDF = () => {
    alert('Exportación a PDF: Esta funcionalidad requiere una librería de generación de PDFs. En un entorno real, se usaría jsPDF o similar.');
  };

  const exportarExcel = () => {
    let csv = 'Fecha,Cliente,Tanque,Cantidad,Precio Unitario,Total,Ganancia\n';
    
    ventasFiltradas.forEach(venta => {
      const cliente = data.clientes.find(c => c.id === venta.clienteId);
      const tanque = data.tanques.find(t => t.id === venta.tanqueId);
      const fecha = new Date(venta.fecha).toLocaleString('es-NI');
      
      csv += `"${fecha}","${cliente?.nombre || 'N/A'}","${tanque?.marca || 'N/A'}",${venta.cantidad},${venta.precioUnitario},${venta.total},${venta.ganancia}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `reporte_ventas_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <FileText className="w-7 h-7 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">Reportes de Ventas</h2>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Filtrar por Rango de Fechas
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

      {/* Resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm mb-1">Total de Ventas</p>
          <p className="text-2xl font-bold text-gray-800">{ventasFiltradas.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm mb-1">Ingresos Totales</p>
          <p className="text-2xl font-bold text-green-600">C$ {totalVentas.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm mb-1">Ganancias Totales</p>
          <p className="text-2xl font-bold text-blue-600">C$ {totalGanancias.toFixed(2)}</p>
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

      {/* Ventas por Día */}
      <div className="bg-white rounded-xl shadow-md p-5">
        <h3 className="font-bold text-gray-800 mb-4">Ventas por Día</h3>
        {Object.keys(ventasPorDia).length === 0 ? (
          <p className="text-gray-500 text-center py-8">No hay ventas en el período seleccionado</p>
        ) : (
          <div className="space-y-3">
            {Object.entries(ventasPorDia).sort((a, b) => b[0].localeCompare(a[0])).map(([fecha, datos]) => (
              <div key={fecha} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-gray-800">
                      {new Date(fecha + 'T00:00:00').toLocaleDateString('es-NI', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                    <p className="text-sm text-gray-600">
                      {datos.ventas} venta(s) - {datos.cantidad} tanque(s)
                    </p>
                  </div>
                  <p className="font-bold text-lg text-blue-600">C$ {datos.total.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Detalle de Ventas */}
      <div className="bg-white rounded-xl shadow-md p-5">
        <h3 className="font-bold text-gray-800 mb-4">Detalle de Ventas</h3>
        {ventasFiltradas.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No hay ventas registradas</p>
        ) : (
          <div className="space-y-3">
            {ventasFiltradas.slice().reverse().map(venta => {
              const cliente = data.clientes.find(c => c.id === venta.clienteId);
              const tanque = data.tanques.find(t => t.id === venta.tanqueId);
              return (
                <div key={venta.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <p className="font-bold text-gray-800">{cliente?.nombre || 'Cliente desconocido'}</p>
                      <p className="text-sm text-gray-600">
                        {tanque?.marca || 'Tanque'} ({tanque?.peso} {tanque?.unidadPeso})
                      </p>
                      <p className="text-sm text-gray-600">
                        {venta.cantidad} × C$ {venta.precioUnitario.toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(venta.fecha).toLocaleString('es-NI')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-gray-800">C$ {venta.total.toFixed(2)}</p>
                      <p className="text-sm text-green-600">Ganancia: C$ {venta.ganancia.toFixed(2)}</p>
                    </div>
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
