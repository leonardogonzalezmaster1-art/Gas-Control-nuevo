import { useState } from 'react';
import { ShoppingCart, AlertCircle } from 'lucide-react';
import type { AppData, Venta } from '../App';

type VentasProps = {
  data: AppData;
  setData: (data: AppData) => void;
};

export function Ventas({ data, setData }: VentasProps) {
  const [formData, setFormData] = useState({
    clienteId: '',
    tanqueId: '',
    cantidad: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const tanque = data.tanques.find(t => t.id === formData.tanqueId);
    if (!tanque) {
      setError('Seleccione un tanque válido');
      return;
    }

    const cantidad = parseInt(formData.cantidad);
    if (cantidad <= 0) {
      setError('La cantidad debe ser mayor a 0');
      return;
    }

    if (cantidad > tanque.stock) {
      setError(`Stock insuficiente. Solo hay ${tanque.stock} unidades disponibles`);
      return;
    }

    const total = cantidad * tanque.precioVenta;
    const ganancia = cantidad * (tanque.precioVenta - tanque.precioCompra);

    const venta: Venta = {
      id: Date.now().toString(),
      clienteId: formData.clienteId,
      tanqueId: formData.tanqueId,
      cantidad: cantidad,
      precioUnitario: tanque.precioVenta,
      total: total,
      fecha: new Date().toISOString(),
      ganancia: ganancia,
    };

    // Actualizar stock del tanque
    const tanquesActualizados = data.tanques.map(t =>
      t.id === formData.tanqueId
        ? { ...t, stock: t.stock - cantidad }
        : t
    );

    setData({
      ...data,
      tanques: tanquesActualizados,
      ventas: [...data.ventas, venta],
    });

    // Reset form
    setFormData({
      clienteId: '',
      tanqueId: '',
      cantidad: '',
    });

    alert('¡Venta registrada exitosamente!');
  };

  const tanqueSeleccionado = data.tanques.find(t => t.id === formData.tanqueId);
  const total = tanqueSeleccionado && formData.cantidad
    ? parseFloat(formData.cantidad) * tanqueSeleccionado.precioVenta
    : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <ShoppingCart className="w-7 h-7 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">Registrar Venta</h2>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-800">{error}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Seleccionar Cliente *
            </label>
            {data.clientes.length === 0 ? (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-800 text-sm">
                  No hay clientes registrados. Agregue un cliente primero.
                </p>
              </div>
            ) : (
              <select
                required
                value={formData.clienteId}
                onChange={(e) => setFormData({ ...formData, clienteId: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">-- Seleccione un cliente --</option>
                {data.clientes.map(cliente => (
                  <option key={cliente.id} value={cliente.id}>
                    {cliente.nombre} - {cliente.telefono}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Seleccionar Tanque de Gas *
            </label>
            {data.tanques.length === 0 ? (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-800 text-sm">
                  No hay tanques en inventario. Agregue tanques primero.
                </p>
              </div>
            ) : (
              <select
                required
                value={formData.tanqueId}
                onChange={(e) => setFormData({ ...formData, tanqueId: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">-- Seleccione un tanque --</option>
                {data.tanques.map(tanque => (
                  <option key={tanque.id} value={tanque.id}>
                    {tanque.marca} - {tanque.peso} {tanque.unidadPeso} (Stock: {tanque.stock}) - C$ {tanque.precioVenta.toFixed(2)}
                  </option>
                ))}
              </select>
            )}
          </div>

          {tanqueSeleccionado && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-blue-600">Stock Disponible</p>
                  <p className="font-bold text-blue-800">{tanqueSeleccionado.stock} unidades</p>
                </div>
                <div>
                  <p className="text-blue-600">Precio Unitario</p>
                  <p className="font-bold text-blue-800">C$ {tanqueSeleccionado.precioVenta.toFixed(2)}</p>
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Cantidad *
            </label>
            <input
              type="number"
              required
              min="1"
              value={formData.cantidad}
              onChange={(e) => setFormData({ ...formData, cantidad: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Número de tanques"
            />
          </div>

          {total > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-600 text-sm mb-1">Total a Pagar</p>
              <p className="text-3xl font-bold text-green-700">C$ {total.toFixed(2)}</p>
              {tanqueSeleccionado && (
                <p className="text-green-600 text-sm mt-2">
                  Ganancia: C$ {((tanqueSeleccionado.precioVenta - tanqueSeleccionado.precioCompra) * parseFloat(formData.cantidad || '0')).toFixed(2)}
                </p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={data.clientes.length === 0 || data.tanques.length === 0}
            className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-6 h-6" />
            Confirmar Venta
          </button>
        </form>
      </div>

      {/* Últimas Ventas */}
      <div className="bg-white rounded-xl shadow-md p-5">
        <h3 className="font-bold text-gray-800 mb-4">Últimas Ventas Registradas</h3>
        {data.ventas.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No hay ventas registradas</p>
        ) : (
          <div className="space-y-3">
            {data.ventas.slice(-5).reverse().map(venta => {
              const cliente = data.clientes.find(c => c.id === venta.clienteId);
              const tanque = data.tanques.find(t => t.id === venta.tanqueId);
              return (
                <div key={venta.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <p className="font-bold text-gray-800">{cliente?.nombre || 'Cliente desconocido'}</p>
                      <p className="text-sm text-gray-600">
                        {tanque?.marca || 'Tanque'} - {venta.cantidad} unidad(es)
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(venta.fecha).toLocaleString('es-NI')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-blue-600">C$ {venta.total.toFixed(2)}</p>
                      <p className="text-sm text-green-600">+C$ {venta.ganancia.toFixed(2)}</p>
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
