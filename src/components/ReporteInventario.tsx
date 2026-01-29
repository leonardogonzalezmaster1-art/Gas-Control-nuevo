import { Package, Download, AlertTriangle } from 'lucide-react';
import type { AppData } from '../App';

type ReporteInventarioProps = {
  data: AppData;
};

export function ReporteInventario({ data }: ReporteInventarioProps) {
  const totalStock = data.tanques.reduce((sum, t) => sum + t.stock, 0);
  const valorTotalInventario = data.tanques.reduce(
    (sum, t) => sum + (t.stock * t.precioCompra),
    0
  );
  const valorVentaPotencial = data.tanques.reduce(
    (sum, t) => sum + (t.stock * t.precioVenta),
    0
  );
  const tanquesBajoStock = data.tanques.filter(t => t.stock < 5);

  const exportarExcel = () => {
    let csv = 'Marca,Peso,Unidad,Stock,Precio Compra,Precio Venta,Valor Total Compra,Valor Total Venta,Ganancia Potencial\n';
    
    data.tanques.forEach(tanque => {
      const valorCompra = tanque.stock * tanque.precioCompra;
      const valorVenta = tanque.stock * tanque.precioVenta;
      const ganancia = valorVenta - valorCompra;
      
      csv += `"${tanque.marca}",${tanque.peso},"${tanque.unidadPeso}",${tanque.stock},${tanque.precioCompra},${tanque.precioVenta},${valorCompra},${valorVenta},${ganancia}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `reporte_inventario_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const exportarPDF = () => {
    alert('Exportación a PDF: Esta funcionalidad requiere una librería de generación de PDFs. En un entorno real, se usaría jsPDF o similar.');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Package className="w-7 h-7 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">Reporte de Inventario</h2>
      </div>

      {/* Resumen General */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm mb-1">Total en Stock</p>
          <p className="text-2xl font-bold text-gray-800">{totalStock} unidades</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm mb-1">Valor de Inventario</p>
          <p className="text-2xl font-bold text-blue-600">C$ {valorTotalInventario.toFixed(2)}</p>
          <p className="text-xs text-gray-500 mt-1">Precio de compra</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm mb-1">Valor Potencial</p>
          <p className="text-2xl font-bold text-green-600">C$ {valorVentaPotencial.toFixed(2)}</p>
          <p className="text-xs text-gray-500 mt-1">Precio de venta</p>
        </div>
      </div>

      {/* Botones de Exportación */}
      <div className="flex gap-3">
        <button
          onClick={exportarPDF}
          disabled={data.tanques.length === 0}
          className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-red-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          <Download className="w-5 h-5" />
          Exportar PDF
        </button>
        <button
          onClick={exportarExcel}
          disabled={data.tanques.length === 0}
          className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          <Download className="w-5 h-5" />
          Exportar Excel
        </button>
      </div>

      {/* Alertas de Stock Bajo */}
      {tanquesBajoStock.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <h3 className="font-bold text-yellow-800 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Productos con Bajo Stock ({tanquesBajoStock.length})
          </h3>
          <div className="space-y-2">
            {tanquesBajoStock.map(tanque => (
              <div key={tanque.id} className="bg-white rounded-lg p-3 flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-800">{tanque.marca}</p>
                  <p className="text-sm text-gray-600">{tanque.peso} {tanque.unidadPeso}</p>
                </div>
                <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {tanque.stock} restantes
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Inventario Detallado */}
      <div className="bg-white rounded-xl shadow-md p-5">
        <h3 className="font-bold text-gray-800 mb-4">Stock Disponible por Marca y Peso</h3>
        {data.tanques.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No hay productos en inventario</p>
        ) : (
          <div className="space-y-3">
            {data.tanques.map(tanque => {
              const valorCompra = tanque.stock * tanque.precioCompra;
              const valorVenta = tanque.stock * tanque.precioVenta;
              const ganancia = valorVenta - valorCompra;

              return (
                <div key={tanque.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-bold text-lg text-gray-800">{tanque.marca}</h4>
                      <p className="text-gray-600">{tanque.peso} {tanque.unidadPeso}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      tanque.stock < 5 ? 'bg-red-100 text-red-800' :
                      tanque.stock < 10 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {tanque.stock} en stock
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-600">Precio Compra</p>
                      <p className="font-semibold text-gray-800">C$ {tanque.precioCompra.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Precio Venta</p>
                      <p className="font-semibold text-gray-800">C$ {tanque.precioVenta.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Valor Total (Compra)</p>
                      <p className="font-semibold text-blue-600">C$ {valorCompra.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Valor Total (Venta)</p>
                      <p className="font-semibold text-green-600">C$ {valorVenta.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-600">Ganancia Potencial</p>
                      <p className="font-bold text-green-600">C$ {ganancia.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Estadísticas Adicionales */}
      <div className="bg-white rounded-xl shadow-md p-5">
        <h3 className="font-bold text-gray-800 mb-4">Estadísticas del Inventario</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-600">Total de productos diferentes</span>
            <span className="font-bold text-gray-800">{data.tanques.length}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-600">Ganancia potencial total</span>
            <span className="font-bold text-green-600">
              C$ {(valorVentaPotencial - valorTotalInventario).toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-600">Margen promedio</span>
            <span className="font-bold text-blue-600">
              {data.tanques.length > 0
                ? ((valorVentaPotencial - valorTotalInventario) / valorTotalInventario * 100).toFixed(1)
                : 0}%
            </span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-gray-600">Productos con stock bajo (&lt;5)</span>
            <span className={`font-bold ${tanquesBajoStock.length > 0 ? 'text-red-600' : 'text-green-600'}`}>
              {tanquesBajoStock.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
