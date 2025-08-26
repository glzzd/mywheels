import { allLinks } from "@/const/allLinks";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerTrigger,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";

// ekle
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { LogOut, ShoppingBasket, User } from "lucide-react";

export default function Navbar() {
  // TODO: Bunu gerçek auth durumunla değiştir (Context/Zustand vs.)
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Demo sepet verisi
  const cartItems = [
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
    { id: 1, name: '18" Alüminium Disk', price: 220, qty: 2 },
    { id: 2, name: '19" Sport Disk', price: 340, qty: 1 },
  ];
  const subtotal = cartItems.reduce((s, it) => s + it.price * it.qty, 0);

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.email.value.trim();
    const password = form.password.value;
    // Burada login API'nı çağır ve başarılı olursa:
    // await api.login({ email, password })
    setIsLoggedIn(true); // demo
  };

  return (
    <header className="bg-[#171717]">
      <div className="mx-auto h-24 px-8 grid grid-cols-3 items-center">
        {/* Sol: Logo */}
        <div className="justify-self-start">
          <Link to="/" className="text-red-600 font-extrabold text-3xl">
            MyWheels
          </Link>
        </div>

        {/* Orta: Linkler */}
        <nav className="justify-self-center">
          <ul className="flex gap-8">
            {allLinks.navbarLinks.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    [
                      "text-white transition-all",
                      "hover:border-b-2 hover:border-red-600 pb-1",
                      isActive
                        ? "font-semibold border-b-2 border-red-600 pb-1"
                        : "",
                    ].join(" ")
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sağ: Giriş/ Sepet */}
        <div className="justify-self-end text-white">
          {/* Giriş yapılmamışsa: MODAL (Dialog) */}
          {!isLoggedIn ? (
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-red-600 hover:bg-red-600/90">
                  <User/> Daxil ol
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#1c1c1c] text-white border-white/10">
                <DialogHeader>
                  <DialogTitle>Giriş yap</DialogTitle>
                  <DialogDescription className="text-white/70">
                    E-posta və şifrənizi daxil edin.
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="email" className="text-white">
                      E-posta
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="ornek@mywheels.az"
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password" className="text-white">
                      Şifrə
                    </Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      type="submit"
                      className="bg-red-600 hover:bg-red-600/90 flex-1"
                    >
                      Giriş yap
                    </Button>
                    <DialogClose asChild>
                      <Button variant="outline" className="flex-1">
                        İptal
                      </Button>
                    </DialogClose>
                  </div>
                </form>

                <p className="text-sm text-white/70">
                  Hesabın yoxdu?{" "}
                  <Link to="/register" className="underline hover:text-white">
                    Qeydiyyat
                  </Link>
                </p>
              </DialogContent>
            </Dialog>
          ) : (
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="secondary" className="text-[#171717]">
                  <ShoppingBasket/> Səbətiniz ({cartItems.length})
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="bg-[#1c1c1c] text-white border-l border-white/10 w-[380px] max-w-[90vw] p-0 flex h-dvh flex-col"
              >
                {/* Üst başlık (scroll'dan bağımsız) */}
                <SheetHeader className="px-4 py-4 border-b border-white/10">
                  <SheetTitle className="text-[#EDEDED] font-bold">Səbətiniz</SheetTitle>
                  <SheetDescription className="text-white/70">
                    Səbətinizə əlavə etdiyiniz məhsullar
                  </SheetDescription>
                </SheetHeader>

                {/* Scrollable içerik */}
                <div className="flex-1 min-h-0 overflow-y-auto px-4 py-2">
                  {cartItems.length === 0 ? (
                    <div className="text-white/70 py-6">Səbət boşdur.</div>
                  ) : (
                    <ul className="divide-y divide-white/10">
                      {cartItems.map((it, idx) => (
                        <li
                          key={`${it.id}-${idx}`}
                          className="py-3 flex items-center justify-between"
                        >
                          <div>
                            <div className="font-medium">{it.name}</div>
                            <div className="text-sm text-white/70">
                              Ədəd: {it.qty}
                            </div>
                          </div>
                          <div className="font-semibold">
                            ${(it.price * it.qty).toFixed(2)}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Alt toplam + butonlar (sabit bölgede) */}
                <div className="border-t border-white/10">
                  <div className="px-4 pt-3 pb-4 flex items-center justify-between">
                    <span className="text-white/80">Cəmi</span>
                    <span className="text-lg font-bold">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>

                  <SheetFooter className="px-4 pb-4">
                    <Button className="bg-red-600 hover:bg-red-600/90 w-full">
                      Sifarişi tamamla
                    </Button>
                    <SheetClose asChild>
                      <Button variant="outline" className="w-full">
                        Bağla
                      </Button>
                    </SheetClose>
                  </SheetFooter>
                </div>
              </SheetContent>
            </Sheet>

                  
          )}
          {isLoggedIn && (<Dialog>
              <DialogTrigger asChild>
                <Button className="bg-red-600 hover:bg-red-600/90 ml-4">
                  <LogOut/>
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#1c1c1c] text-white border-white/10">
                <DialogHeader>
                  <DialogTitle>Giriş yap</DialogTitle>
                  <DialogDescription className="text-white/70">
                    E-posta və şifrənizi daxil edin.
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="email" className="text-white">
                      E-posta
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="ornek@mywheels.az"
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password" className="text-white">
                      Şifrə
                    </Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      type="submit"
                      className="bg-red-600 hover:bg-red-600/90 flex-1"
                    >
                      Giriş yap
                    </Button>
                    <DialogClose asChild>
                      <Button variant="outline" className="flex-1">
                        İptal
                      </Button>
                    </DialogClose>
                  </div>
                </form>

                <p className="text-sm text-white/70">
                  Hesabın yoxdu?{" "}
                  <Link to="/register" className="underline hover:text-white">
                    Qeydiyyat
                  </Link>
                </p>
              </DialogContent>
            </Dialog>)  }
        </div>
      </div>
    </header>
  );
}
