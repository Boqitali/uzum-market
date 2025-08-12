import { useAppDispatch } from "../hooks/useAppDispatch";
import { useAppSelector } from "../hooks/useAppSelector";
import { removeFromCart, clearCart } from "../features/cartSlice";

export default function Cart() {
  const cart = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();
  const total = cart.reduce((sum, it) => sum + it.price, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {cart.map((item) => (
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
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="text-lg font-semibold">Total: ${total}</div>
            <div className="flex gap-2">
              <button
                onClick={() => dispatch(clearCart())}
                className="px-3 py-2 bg-gray-200 rounded"
              >
                Clear
              </button>
              <button className="px-3 py-2 bg-green-600 text-white rounded">
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
