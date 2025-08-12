import React, { type FC } from "react";
import type { Product } from "../types";
import { addToCart } from "../features/cartSlice";
import { addToWishlist } from "../features/wishlistSlice";
import { useAppDispatch } from "../hooks/useAppDispatch";

const ProductCard: FC<{ product: Product }> = ({ product }) => {
  const dispatch = useAppDispatch();

  const image =
    product.thumbnail ??
    product.images?.[0] ??
    "https://via.placeholder.com/200";

  return (
    <div className="bg-white border rounded-lg p-4 flex flex-col items-center shadow-sm">
      <img
        src={image}
        alt={product.title}
        className="w-40 h-40 object-cover mb-3 rounded"
      />
      <h3 className="font-semibold text-sm text-center">{product.title}</h3>
      <p className="text-xs text-gray-500">{product.brand}</p>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-lg font-bold">${product.price}</span>
        {product.discountPercentage ? (
          <span className="text-sm text-green-600">
            -{product.discountPercentage}%
          </span>
        ) : null}
      </div>

      <div className="flex gap-2 mt-3">
        <button
          onClick={() =>
            dispatch(
              addToWishlist({
                id: product.id,
                title: product.title,
                price: product.price,
                image,
              })
            )
          }
          className="px-3 py-1 bg-pink-500 text-white rounded"
        >
          Wishlist
        </button>

        <button
          onClick={() =>
            dispatch(
              addToCart({
                id: product.id,
                title: product.title,
                price: product.price,
                image,
              })
            )
          }
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Cart
        </button>
      </div>
    </div>
  );
};

export default React.memo(ProductCard);
