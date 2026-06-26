import { ShoppingBag } from "lucide-react";

const Footer = () => (
  <footer className="mt-16 border-t border-stone-200 bg-white">
    <div className="container-pad grid gap-8 py-10 md:grid-cols-[1.2fr_1fr_1fr]">
      <div>
        <div className="flex items-center gap-2 text-lg font-black">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-brand-600 text-white">
            <ShoppingBag size={19} />
          </span>
          ShopSphere
        </div>
        <p className="mt-3 max-w-md text-sm leading-6 text-stone-600">
          A complete MERN-style e-commerce experience built with React, Express, and MySQL.
        </p>
      </div>
      <div>
        <h3 className="font-bold">Shop</h3>
        <p className="mt-3 text-sm text-stone-600">Electronics, fashion, home goods, and everyday accessories.</p>
      </div>
      <div>
        <h3 className="font-bold">Support</h3>
        <p className="mt-3 text-sm text-stone-600">Secure checkout, order history, and admin order management.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
