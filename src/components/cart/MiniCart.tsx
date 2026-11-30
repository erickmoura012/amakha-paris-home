import { FREE_SHIPPING_FROM } from "@/data/content";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/store/CartProvider";
import type { CartItem as CartItemType } from "@/store/cart";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { Icon } from "@/components/ui/Icon";
import { LineItem } from "./LineItem";

function CartLine({ item }: { item: CartItemType }) {
  const { dispatch } = useCart();
  const setQuantity = (quantity: number) => dispatch({ type: "setQuantity", id: item.id, quantity });
  return (
    <LineItem
      product={item.product}
      price={formatPrice(item.product.price * item.quantity)}
      onRemove={() => dispatch({ type: "remove", id: item.id })}
      removeLabel={`Remover ${item.product.name} do carrinho`}
    >
      <div role="group" aria-label="Quantidade" className="inline-flex w-fit items-center rounded border border-gray-450">
        <button type="button" onClick={() => setQuantity(item.quantity - 1)} className="flex size-7 items-center justify-center transition-colors duration-(--duration-fast) hover:bg-gray-200">
          <Icon name="minus" size={16} />
          <span className="sr-only">Diminuir quantidade de {item.product.name}</span>
        </button>
        <span aria-live="polite" className="min-w-7 text-center text-sm font-medium">{item.quantity}</span>
        <button type="button" onClick={() => setQuantity(item.quantity + 1)} className="flex size-7 items-center justify-center transition-colors duration-(--duration-fast) hover:bg-gray-200">
          <Icon name="plus" size={16} />
          <span className="sr-only">Aumentar quantidade de {item.product.name}</span>
        </button>
      </div>
    </LineItem>
  );
}

/** Carrinho lateral: itens com quantidade, remoção, subtotal e progresso do frete grátis. */
export function MiniCart() {
  const cart = useCart();
  const missing = Math.max(0, FREE_SHIPPING_FROM - cart.subtotal);
  const progress = Math.min(100, (cart.subtotal / FREE_SHIPPING_FROM) * 100);

  return (
    <Drawer
      id="minicart"
      title={<>Meu carrinho ({cart.count})</>}
      isOpen={cart.isOpen}
      onClose={cart.close}
      closeLabel="Fechar carrinho"
      footer={
        cart.items.length > 0 && (
          <>
            <div className="flex flex-col gap-1.5 text-xs">
              <p>{missing > 0 ? `Faltam ${formatPrice(missing)} para ganhar frete grátis` : "Você ganhou frete grátis!"}</p>
              <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-gray-200">
                <div className="h-full rounded-full bg-yellow transition-[width] duration-(--duration-base)" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <p className="flex justify-between text-base font-semibold"><span>Subtotal</span> <span>{formatPrice(cart.subtotal)}</span></p>
            <Button href="#checkout">Finalizar compra</Button>
            <Button variant="ghost" onClick={cart.close}>Continuar comprando</Button>
          </>
        )
      }
    >
      {cart.items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-12 text-center text-gray-700">
          <Icon name="bag" size={48} className="text-gray-500" />
          <p>Seu carrinho está vazio.</p>
          <Button variant="ghost" onClick={cart.close}>Continuar comprando</Button>
        </div>
      ) : (
        <ul>{cart.items.map((item) => <CartLine key={item.id} item={item} />)}</ul>
      )}
    </Drawer>
  );
}
