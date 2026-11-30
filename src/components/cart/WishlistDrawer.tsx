import { formatPrice } from "@/lib/format";
import { useCart } from "@/store/CartProvider";
import { useWishlist } from "@/store/WishlistProvider";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { Icon } from "@/components/ui/Icon";
import { LineItem } from "./LineItem";

/** Favoritos: lista guardada no navegador, com compra direta (fecha este painel e abre o carrinho). */
export function WishlistDrawer() {
  const wishlist = useWishlist();
  const cart = useCart();

  const buy = (id: string) => {
    cart.dispatch({ type: "add", id });
    wishlist.close();
    cart.open();
  };

  return (
    <Drawer id="favoritos" title={<>Meus favoritos ({wishlist.ids.length})</>} isOpen={wishlist.isOpen} onClose={wishlist.close} closeLabel="Fechar favoritos">
      {wishlist.products.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-12 text-center text-gray-700">
          <Icon name="heart" size={48} className="text-gray-500" />
          <p>Você ainda não favoritou nenhum produto.<br />Toque no coração dos cards para guardar aqui.</p>
          <Button variant="ghost" onClick={wishlist.close}>Continuar comprando</Button>
        </div>
      ) : (
        <ul>
          {wishlist.products.map((product) => (
            <LineItem key={product.id} product={product} price={formatPrice(product.price)} onRemove={() => wishlist.toggle(product.id)} removeLabel={`Remover ${product.name} dos favoritos`}>
              <Button onClick={() => buy(product.id)} className="h-8 w-fit px-4 text-xs">
                Comprar<span className="sr-only">: {product.name}</span>
              </Button>
            </LineItem>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
