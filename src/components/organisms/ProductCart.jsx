import React from 'react';
import { ShoppingBagIcon } from '@heroicons/react/24/solid';

export const ProductCard = ({
  imageUrl,
  category,
  name,
  price,
  oldPrice
}) => {
  return (
    <div 
      className="group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
    >
      <div className="aspect-w-3 aspect-h-4 bg-gray-200 sm:aspect-none sm:h-60">
        <img
          src={imageUrl}
          alt={name}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105 sm:h-full sm:w-full"
        />
      </div>
      <div className="flex flex-1 flex-col space-y-2 p-4">
        <p className="text-sm text-gray-500">{category}</p>
        <h3 className="text-lg font-medium text-gray-900">
          <a href="#">
            <span aria-hidden="true" className="absolute inset-0" />
            {name}
          </a>
        </h3>
        <div className="flex items-baseline gap-2">
          <p className="text-xl font-semibold text-indigo-600">${price}</p>
          {oldPrice && (
            <p className="text-sm text-gray-400 line-through">${oldPrice}</p>
          )}
        </div>
        <div className="flex-1 flex items-end">
           <button
            type="button"
            className="relative flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            <ShoppingBagIcon className="w-5 h-5 mr-2"/>
            Añadir al carrito
          </button>
        </div>
      </div>
    </div>
  );
};
