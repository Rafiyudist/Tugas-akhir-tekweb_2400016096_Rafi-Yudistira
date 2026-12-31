export const products = [
  { id: 1, name: 'Kopi Tubruk', note: 'Hitam pekat, diseduh langsung', price: 8000 },
  { id: 2, name: 'Es Kopi Susu', note: 'Susu segar dan gula aren', price: 15000 },
  { id: 3, name: 'Kopi Joss', note: 'Dengan arang panas', price: 10000 },
  { id: 4, name: 'Wedang Jahe', note: 'Jahe bakar, tanpa kopi', price: 9000 },
  { id: 5, name: 'Pisang Goreng', note: 'Tiga potong, hangat', price: 12000 },
]

export const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID')
