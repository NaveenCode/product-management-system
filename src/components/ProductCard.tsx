import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
}

export function ProductCard({ product, onEdit }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 border border-gray-200 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            product.isActive
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {product.isActive ? 'Active' : 'Inactive'}
        </span>
      </div>

      <div className="space-y-2 mb-4 grow">
        <p className="text-2xl font-bold text-blue-600">
          ₹{product.price.toLocaleString()}
        </p>
        <p className="text-sm text-gray-600 font-medium">{product.category}</p>
        <p className="text-sm text-gray-700">
          <span className="font-medium">Stock:</span> {product.stock}
        </p>
        {product.description && (
          <p className="text-sm text-gray-600 mt-2">{product.description}</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {product.tags.map((tag, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
          >
            {tag}
          </span>
        ))}
      </div>

      <button
        onClick={() => onEdit(product)}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 mt-auto"
      >
        Edit
      </button>
    </div>
  );
}
