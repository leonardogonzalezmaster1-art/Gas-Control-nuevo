import { useState } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import type { AppData, Tanque } from '../App';

type InventarioProps = {
  data: AppData;
  setData: (data: AppData) => void;
};

export function Inventario({ data, setData }: InventarioProps) {
  const [showModal, setShowModal] = useState(false);
  const [editingTanque, setEditingTanque] = useState<Tanque | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    marca: '',
    peso: '',
    unidadPeso: 'lb' as 'lb' | 'kg',
    stock: '',
    precioCompra: '',
    precioVenta: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const tanqueData: Tanque = {
      id: editingTanque?.id || Date.now().toString(),
      marca: formData.marca,
      peso: parseFloat(formData.peso),
      unidadPeso: formData.unidadPeso,
      stock: parseInt(formData.stock),
      precioCompra: parseFloat(formData.precioCompra),
      precioVenta: parseFloat(formData.precioVenta),
    };

    if (editingTanque) {
      setData({
        ...data,
        tanques: data.tanques.map(t => t.id === editingTanque.id ? tanqueData : t)
      });
    } else {
      setData({
        ...data,
        tanques: [...data.tanques, tanqueData]
      });
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      marca: '',
      peso: '',
      unidadPeso: 'lb',
      stock: '',
      precioCompra: '',
      precioVenta: '',
    });
    setEditingTanque(null);
    setShowModal(false);
  };

  const handleEdit = (tanque: Tanque) => {
    setEditingTanque(tanque);
    setFormData({
      marca: tanque.marca,
      peso: tanque.peso.toString(),
      unidadPeso: tanque.unidadPeso,
      stock: tanque.stock.toString(),
      precioCompra: tanque.precioCompra.toString(),
      precioVenta: tanque.precioVenta.toString(),
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Está seguro de eliminar este tanque?')) {
      setData({
        ...data,
        tanques: data.tanques.filter(t => t.id !== id)
      });
    }
  };

  const filteredTanques = data.tanques.filter(t =>
    t.marca.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Inventario</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Agregar Tanque
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar por marca..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Tanques List */}
      <div className="space-y-3">
        {filteredTanques.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <p className="text-gray-500">No hay tanques registrados</p>
          </div>
        ) : (
          filteredTanques.map(tanque => (
            <div key={tanque.id} className="bg-white rounded-xl shadow-md p-4">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-800">{tanque.marca}</h3>
                  <p className="text-gray-600">{tanque.peso} {tanque.unidadPeso}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(tanque)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(tanque.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-600">Stock</p>
                  <p className="font-semibold text-gray-800">{tanque.stock} unidades</p>
                </div>
                <div>
                  <p className="text-gray-600">Precio Venta</p>
                  <p className="font-semibold text-green-600">C$ {tanque.precioVenta.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-gray-600">Precio Compra</p>
                  <p className="font-semibold text-gray-800">C$ {tanque.precioCompra.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-gray-600">Ganancia/unidad</p>
                  <p className="font-semibold text-blue-600">C$ {(tanque.precioVenta - tanque.precioCompra).toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">
              {editingTanque ? 'Editar Tanque' : 'Agregar Tanque'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Marca del Tanque *
                </label>
                <input
                  type="text"
                  required
                  value={formData.marca}
                  onChange={(e) => setFormData({ ...formData, marca: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: Tropigas, Repsol"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Peso *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.peso}
                    onChange={(e) => setFormData({ ...formData, peso: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Unidad *
                  </label>
                  <select
                    value={formData.unidadPeso}
                    onChange={(e) => setFormData({ ...formData, unidadPeso: e.target.value as 'lb' | 'kg' })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="lb">Libras</option>
                    <option value="kg">Kilogramos</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Cantidad en Stock *
                </label>
                <input
                  type="number"
                  required
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Precio de Compra (C$) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.precioCompra}
                  onChange={(e) => setFormData({ ...formData, precioCompra: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Precio de Venta (C$) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.precioVenta}
                  onChange={(e) => setFormData({ ...formData, precioVenta: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                  {editingTanque ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
