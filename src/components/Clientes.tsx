import { useState } from 'react';
import { Plus, Edit2, Trash2, Search, ShoppingBag } from 'lucide-react';
import type { AppData, Cliente } from '../App';

type ClientesProps = {
  data: AppData;
  setData: (data: AppData) => void;
};

export function Clientes({ data, setData }: ClientesProps) {
  const [showModal, setShowModal] = useState(false);
  const [editingCliente, setEditingCliente] = useState<Cliente | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCliente, setSelectedCliente] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    direccion: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const clienteData: Cliente = {
      id: editingCliente?.id || Date.now().toString(),
      nombre: formData.nombre,
      telefono: formData.telefono,
      direccion: formData.direccion,
    };

    if (editingCliente) {
      setData({
        ...data,
        clientes: data.clientes.map(c => c.id === editingCliente.id ? clienteData : c)
      });
    } else {
      setData({
        ...data,
        clientes: [...data.clientes, clienteData]
      });
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      telefono: '',
      direccion: '',
    });
    setEditingCliente(null);
    setShowModal(false);
  };

  const handleEdit = (cliente: Cliente) => {
    setEditingCliente(cliente);
    setFormData({
      nombre: cliente.nombre,
      telefono: cliente.telefono,
      direccion: cliente.direccion,
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Está seguro de eliminar este cliente?')) {
      setData({
        ...data,
        clientes: data.clientes.filter(c => c.id !== id)
      });
    }
  };

  const filteredClientes = data.clientes.filter(c =>
    c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.telefono.includes(searchTerm)
  );

  const getClienteVentas = (clienteId: string) => {
    return data.ventas.filter(v => v.clienteId === clienteId);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Clientes</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Agregar Cliente
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar por nombre o teléfono..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Clientes List */}
      <div className="space-y-3">
        {filteredClientes.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <p className="text-gray-500">No hay clientes registrados</p>
          </div>
        ) : (
          filteredClientes.map(cliente => {
            const ventas = getClienteVentas(cliente.id);
            const totalCompras = ventas.reduce((sum, v) => sum + v.total, 0);
            return (
              <div key={cliente.id} className="bg-white rounded-xl shadow-md">
                <div className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-800">{cliente.nombre}</h3>
                      <p className="text-gray-600">{cliente.telefono}</p>
                      {cliente.direccion && (
                        <p className="text-sm text-gray-500 mt-1">{cliente.direccion}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(cliente)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(cliente.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-xs text-blue-600 mb-1">Total Compras</p>
                      <p className="font-bold text-blue-600">C$ {totalCompras.toFixed(2)}</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3">
                      <p className="text-xs text-green-600 mb-1">Transacciones</p>
                      <p className="font-bold text-green-600">{ventas.length}</p>
                    </div>
                  </div>

                  {ventas.length > 0 && (
                    <button
                      onClick={() => setSelectedCliente(selectedCliente === cliente.id ? null : cliente.id)}
                      className="w-full text-blue-600 text-sm flex items-center justify-center gap-2 hover:bg-blue-50 py-2 rounded-lg transition-colors"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      {selectedCliente === cliente.id ? 'Ocultar' : 'Ver'} Historial de Compras
                    </button>
                  )}
                </div>

                {/* Historial de Compras */}
                {selectedCliente === cliente.id && ventas.length > 0 && (
                  <div className="border-t border-gray-200 p-4 bg-gray-50">
                    <h4 className="font-semibold text-gray-700 mb-3">Historial de Compras</h4>
                    <div className="space-y-2">
                      {ventas.map(venta => {
                        const tanque = data.tanques.find(t => t.id === venta.tanqueId);
                        return (
                          <div key={venta.id} className="bg-white rounded-lg p-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="font-semibold text-gray-800">
                                  {tanque?.marca || 'Tanque desconocido'}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {venta.cantidad} unidad(es) × C$ {venta.precioUnitario.toFixed(2)}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                  {new Date(venta.fecha).toLocaleString('es-NI')}
                                </p>
                              </div>
                              <p className="font-bold text-blue-600">C$ {venta.total.toFixed(2)}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">
              {editingCliente ? 'Editar Cliente' : 'Agregar Cliente'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="8888-8888"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Dirección (Opcional)
                </label>
                <textarea
                  value={formData.direccion}
                  onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingCliente ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
