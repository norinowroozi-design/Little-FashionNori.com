"use client";

import Image from "next/image";
import { useEffect } from "react";

export default function CartModal({
  isOpen,
  onClose,
  product,
  quantity,
}: {
  isOpen: boolean;
  onClose: () => void;
  product: any;
  quantity: number;
}) {
  if (!isOpen || !product) return null;

  const total = product.price * quantity;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-8"
      onClick={onClose}
    >
      {/* Modal */}
      <div
        className="relative w-full max-w-4xl max-h-175 bg-white rounded-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-6 top-6 text-4xl text-gray-500 hover:text-black z-10"
        >
          &times;
        </button>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-20">
          {/* Product Image */}
          <div className="w-full">
            <Image
              src={"/images/product/shop.jpeg"}
              alt={product}
              height={300}
              width={300}
              className="w-full h-75 md:h-100 object-cover"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            <h2 className="text-3xl md:text-4xl font-bold text-black">
              {product.name}
            </h2>

            <p className="text-2xl text-gray-500 mt-6">${product.price}</p>

            <div className="space-y-5 mt-6 text-gray-500">
              <p>
                <span className="mr-3">Quantity:</span>
                {quantity}
              </p>

              <p>
                <span className="mr-3">Colour:</span>
                {product.color || "Black"}
              </p>

              <p>
                <span className="mr-3">Size:</span>
                {product.size || "S/S"}
              </p>
            </div>

            {/* Total */}
            <div className="border-t border-gray-200 mt-12 pt-6">
              <p className="text-gray-600 font-semibold">
                Total: <span className="text-black">${total}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Checkout */}
        <div className="border-t border-gray-200 p-8 md:p-12 flex justify-end">
          <button
            onClick={() => alert("Checkout clicked!")}
            className="w-full md:w-105 h-17.5 bg-black text-white hover:bg-gray-800 transition"
          >
            CHECKOUT
          </button>
        </div>
      </div>
    </div>
  );
}
