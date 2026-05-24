export default function BakyPastaCake() { const formatRupiah = (v) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0, }).format(v);

const cart = [ { name: 'Lasagna Special', price: 45000, qty: 1 }, { name: 'Cheese Cake', price: 60000, qty: 2 }, ];

const totalHarga = cart.reduce( (sum, item) => sum + item.price * item.qty, 0 );

return ( <div className="min-h-screen bg-orange-50 text-stone-800"> <header className="bg-[#C46A4A] text-white p-5 shadow-md flex justify-between items-center"> <h1 className="text-2xl font-bold">Baky Pasta & Cake</h1> <div className="flex gap-2"> <button className="bg-white text-[#C46A4A] px-4 py-2 rounded-2xl"> Login </button> <button className="border border-white px-4 py-2 rounded-2xl"> Daftar </button> </div> </header>

<section className="p-8 grid md:grid-cols-3 gap-6">
    {[
      ['Lasagna Special', 'Rp45.000'],
      ['Cheese Cake', 'Rp60.000'],
      ['Creamy Pasta', 'Rp35.000'],
    ].map(([name, price]) => (
      <div key={name} className="bg-white rounded-3xl shadow-md p-5">
        <div className="bg-orange-100 h-40 rounded-2xl mb-4 flex items-center justify-center">
          Foto Produk
        </div>
        <h3 className="font-bold text-lg">{name}</h3>
        <p>{price}</p>
        <button className="mt-3 w-full bg-[#C46A4A] text-white rounded-2xl py-2">
          Tambah ke Keranjang
        </button>
      </div>
    ))}
  </section>

  <section className="bg-white mx-6 rounded-3xl shadow-lg p-6 mb-8">
    <h2 className="text-2xl font-bold mb-4">🛒 Keranjang Belanja</h2>

    <div className="space-y-4">
      {cart.map((item, index) => (
        <div key={index} className="flex justify-between border-b pb-3">
          <div>
            <h3 className="font-semibold">{item.name}</h3>
            <p>
              {formatRupiah(item.price)} × {item.qty}
            </p>
          </div>
          <button className="text-red-500">Hapus</button>
        </div>
      ))}
    </div>

    <div className="mt-6 border-t pt-4">
      <div className="mb-3">
        <p className="font-bold text-lg">Total Harga</p>
        <p className="text-2xl font-bold text-[#C46A4A]">
          {formatRupiah(totalHarga)}
        </p>
      </div>

      <p className="font-semibold">Pengiriman: GoSend</p>
      <p>WhatsApp: +62 815-9962-954</p>

      <button className="mt-4 w-full bg-[#C46A4A] text-white py-3 rounded-2xl">
        Checkout Sekarang
      </button>
    </div>
  </section>
</div>

); }