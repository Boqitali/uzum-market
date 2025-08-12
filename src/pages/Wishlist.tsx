import { useAppDispatch } from "../hooks/useAppDispatch";
import { useAppSelector } from "../hooks/useAppSelector";
import { removeFromWishlist } from "../features/wishlistSlice";

export default function Wishlist() {
  const wishlist = useAppSelector((s) => s.wishlist.items);
  const dispatch = useAppDispatch();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Wishlist </h1>

      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {wishlist.map((item) => (
              <div key={item.id} className="bg-white border p-4 rounded">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-40 object-cover mb-2 rounded"
                />
                <h2 className="font-semibold">{item.title}</h2>
                <p className="text-sm text-gray-600">${item.price}</p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => dispatch(removeFromWishlist(item.id))}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
