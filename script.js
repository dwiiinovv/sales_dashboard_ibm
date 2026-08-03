/**
 * script.js — Sales Dashboard 2024
 * ============================================================
 * Arsitektur: Data pipeline → Filter → KPI → Charts
 *
 * Flow:
 *  1. Data di-embed langsung sebagai konstanta JS (tidak pakai fetch,
 *     sehingga bisa dibuka langsung via file:// tanpa server)
 *  2. Isi opsi filter dari unique values
 *  3. Render KPI & semua chart dari data terfilter
 *  4. Setiap perubahan filter → re-render seluruh dashboard
 * ============================================================
 */

// ============================================================
// DATA — embed langsung dari sales_data.json
// (menghindari CORS error saat dibuka via file://)
// ============================================================
const SALES_DATA = [
  { "id": "TXN001", "date": "2024-01-05", "region": "Jawa", "product_category": "Elektronik", "product_name": "Laptop Pro 15", "quantity": 2, "unit_price": 12500000, "discount": 0.05, "sales_rep": "Andi Saputra", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Online" },
  { "id": "TXN002", "date": "2024-01-07", "region": "Sumatera", "product_category": "Fashion", "product_name": "Jaket Kulit Premium", "quantity": 5, "unit_price": 850000, "discount": 0.10, "sales_rep": "Budi Santoso", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Marketplace" },
  { "id": "TXN003", "date": "2024-01-10", "region": "Kalimantan", "product_category": "Perabot", "product_name": "Sofa Minimalis", "quantity": 1, "unit_price": 4200000, "discount": 0.08, "sales_rep": "Citra Dewi", "customer_type": "B2C", "payment_method": "COD", "sales_channel": "Offline" },
  { "id": "TXN004", "date": "2024-01-12", "region": "Sulawesi", "product_category": "Makanan & Minuman", "product_name": "Paket Snack Premium", "quantity": 20, "unit_price": 150000, "discount": 0.00, "sales_rep": "Dian Pratiwi", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN005", "date": "2024-01-15", "region": "Bali", "product_category": "Elektronik", "product_name": "Smartphone X12", "quantity": 3, "unit_price": 7800000, "discount": 0.07, "sales_rep": "Eko Prabowo", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Online" },
  { "id": "TXN006", "date": "2024-01-18", "region": "Jawa", "product_category": "Kesehatan", "product_name": "Suplemen Vitamin C", "quantity": 30, "unit_price": 120000, "discount": 0.05, "sales_rep": "Fitri Handayani", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN007", "date": "2024-01-20", "region": "Sumatera", "product_category": "Elektronik", "product_name": "Headphone Noise Cancel", "quantity": 4, "unit_price": 2300000, "discount": 0.10, "sales_rep": "Galih Permana", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN008", "date": "2024-01-22", "region": "Jawa", "product_category": "Fashion", "product_name": "Sepatu Lari Pro", "quantity": 8, "unit_price": 1200000, "discount": 0.15, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN009", "date": "2024-01-25", "region": "Kalimantan", "product_category": "Makanan & Minuman", "product_name": "Kopi Arabika Spesial", "quantity": 15, "unit_price": 280000, "discount": 0.00, "sales_rep": "Indah Lestari", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN010", "date": "2024-01-28", "region": "Bali", "product_category": "Perabot", "product_name": "Meja Kerja Ergonomis", "quantity": 2, "unit_price": 3500000, "discount": 0.05, "sales_rep": "Joko Susilo", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Online" },
  { "id": "TXN011", "date": "2024-02-03", "region": "Jawa", "product_category": "Elektronik", "product_name": "Tablet S8", "quantity": 5, "unit_price": 6500000, "discount": 0.08, "sales_rep": "Andi Saputra", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Online" },
  { "id": "TXN012", "date": "2024-02-06", "region": "Sulawesi", "product_category": "Fashion", "product_name": "Kemeja Batik Eksklusif", "quantity": 12, "unit_price": 450000, "discount": 0.10, "sales_rep": "Budi Santoso", "customer_type": "B2C", "payment_method": "COD", "sales_channel": "Marketplace" },
  { "id": "TXN013", "date": "2024-02-08", "region": "Jawa", "product_category": "Kesehatan", "product_name": "Masker N95 Box", "quantity": 50, "unit_price": 85000, "discount": 0.00, "sales_rep": "Citra Dewi", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN014", "date": "2024-02-11", "region": "Sumatera", "product_category": "Perabot", "product_name": "Lemari Pakaian 3 Pintu", "quantity": 1, "unit_price": 5800000, "discount": 0.05, "sales_rep": "Dian Pratiwi", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN015", "date": "2024-02-14", "region": "Bali", "product_category": "Makanan & Minuman", "product_name": "Cokelat Premium Import", "quantity": 25, "unit_price": 195000, "discount": 0.05, "sales_rep": "Eko Prabowo", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN016", "date": "2024-02-17", "region": "Kalimantan", "product_category": "Elektronik", "product_name": "Kamera Mirrorless", "quantity": 2, "unit_price": 18500000, "discount": 0.07, "sales_rep": "Fitri Handayani", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Online" },
  { "id": "TXN017", "date": "2024-02-20", "region": "Jawa", "product_category": "Fashion", "product_name": "Tas Ransel Premium", "quantity": 6, "unit_price": 780000, "discount": 0.10, "sales_rep": "Galih Permana", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN018", "date": "2024-02-23", "region": "Sulawesi", "product_category": "Kesehatan", "product_name": "Timbangan Digital Smart", "quantity": 8, "unit_price": 650000, "discount": 0.05, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN019", "date": "2024-02-26", "region": "Jawa", "product_category": "Makanan & Minuman", "product_name": "Teh Organik Premium", "quantity": 40, "unit_price": 95000, "discount": 0.00, "sales_rep": "Indah Lestari", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN020", "date": "2024-02-28", "region": "Sumatera", "product_category": "Perabot", "product_name": "Kursi Gaming Ergonomis", "quantity": 3, "unit_price": 4800000, "discount": 0.08, "sales_rep": "Joko Susilo", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN021", "date": "2024-03-04", "region": "Jawa", "product_category": "Elektronik", "product_name": "Smart TV 55 inch", "quantity": 2, "unit_price": 9800000, "discount": 0.10, "sales_rep": "Andi Saputra", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN022", "date": "2024-03-07", "region": "Bali", "product_category": "Fashion", "product_name": "Dress Batik Modern", "quantity": 10, "unit_price": 550000, "discount": 0.15, "sales_rep": "Budi Santoso", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN023", "date": "2024-03-10", "region": "Kalimantan", "product_category": "Kesehatan", "product_name": "Oximeter Digital", "quantity": 15, "unit_price": 320000, "discount": 0.05, "sales_rep": "Citra Dewi", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN024", "date": "2024-03-13", "region": "Sulawesi", "product_category": "Makanan & Minuman", "product_name": "Madu Hutan Murni 500g", "quantity": 30, "unit_price": 175000, "discount": 0.00, "sales_rep": "Dian Pratiwi", "customer_type": "B2C", "payment_method": "COD", "sales_channel": "Online" },
  { "id": "TXN025", "date": "2024-03-16", "region": "Jawa", "product_category": "Perabot", "product_name": "Rak Buku Minimalis", "quantity": 4, "unit_price": 1800000, "discount": 0.05, "sales_rep": "Eko Prabowo", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN026", "date": "2024-03-19", "region": "Sumatera", "product_category": "Elektronik", "product_name": "Speaker Bluetooth Portable", "quantity": 7, "unit_price": 1450000, "discount": 0.10, "sales_rep": "Fitri Handayani", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN027", "date": "2024-03-22", "region": "Jawa", "product_category": "Fashion", "product_name": "Celana Jeans Premium", "quantity": 15, "unit_price": 680000, "discount": 0.10, "sales_rep": "Galih Permana", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN028", "date": "2024-03-25", "region": "Bali", "product_category": "Kesehatan", "product_name": "Blender Smoothie 1000W", "quantity": 5, "unit_price": 890000, "discount": 0.07, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN029", "date": "2024-03-28", "region": "Kalimantan", "product_category": "Makanan & Minuman", "product_name": "Susu UHT Full Cream Karton", "quantity": 60, "unit_price": 55000, "discount": 0.00, "sales_rep": "Indah Lestari", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN030", "date": "2024-03-31", "region": "Sulawesi", "product_category": "Perabot", "product_name": "Tempat Tidur Queen Size", "quantity": 1, "unit_price": 8500000, "discount": 0.08, "sales_rep": "Joko Susilo", "customer_type": "B2C", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN031", "date": "2024-04-03", "region": "Jawa", "product_category": "Elektronik", "product_name": "Laptop Pro 15", "quantity": 3, "unit_price": 12500000, "discount": 0.05, "sales_rep": "Andi Saputra", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Online" },
  { "id": "TXN032", "date": "2024-04-06", "region": "Jawa", "product_category": "Makanan & Minuman", "product_name": "Granola Bar Set 12pcs", "quantity": 35, "unit_price": 85000, "discount": 0.05, "sales_rep": "Budi Santoso", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN033", "date": "2024-04-09", "region": "Sumatera", "product_category": "Kesehatan", "product_name": "Kursi Pijat Portable", "quantity": 3, "unit_price": 2800000, "discount": 0.10, "sales_rep": "Citra Dewi", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Marketplace" },
  { "id": "TXN034", "date": "2024-04-12", "region": "Sulawesi", "product_category": "Fashion", "product_name": "Baju Koko Eksklusif", "quantity": 20, "unit_price": 380000, "discount": 0.15, "sales_rep": "Dian Pratiwi", "customer_type": "B2C", "payment_method": "COD", "sales_channel": "Marketplace" },
  { "id": "TXN035", "date": "2024-04-15", "region": "Bali", "product_category": "Perabot", "product_name": "Meja Makan 6 Kursi", "quantity": 1, "unit_price": 11500000, "discount": 0.08, "sales_rep": "Eko Prabowo", "customer_type": "B2C", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN036", "date": "2024-04-18", "region": "Kalimantan", "product_category": "Elektronik", "product_name": "Drone Mini Pro", "quantity": 2, "unit_price": 8900000, "discount": 0.07, "sales_rep": "Fitri Handayani", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Online" },
  { "id": "TXN037", "date": "2024-04-21", "region": "Jawa", "product_category": "Makanan & Minuman", "product_name": "Kopi Arabika Spesial", "quantity": 25, "unit_price": 280000, "discount": 0.00, "sales_rep": "Galih Permana", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN038", "date": "2024-04-24", "region": "Jawa", "product_category": "Fashion", "product_name": "Sneakers Premium Brand", "quantity": 9, "unit_price": 1650000, "discount": 0.10, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN039", "date": "2024-04-27", "region": "Sumatera", "product_category": "Kesehatan", "product_name": "Suplemen Vitamin C", "quantity": 40, "unit_price": 120000, "discount": 0.05, "sales_rep": "Indah Lestari", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN040", "date": "2024-04-30", "region": "Sulawesi", "product_category": "Perabot", "product_name": "Sofa Minimalis", "quantity": 2, "unit_price": 4200000, "discount": 0.08, "sales_rep": "Joko Susilo", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN041", "date": "2024-05-02", "region": "Jawa", "product_category": "Elektronik", "product_name": "Smartphone X12", "quantity": 6, "unit_price": 7800000, "discount": 0.07, "sales_rep": "Andi Saputra", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Marketplace" },
  { "id": "TXN042", "date": "2024-05-05", "region": "Bali", "product_category": "Makanan & Minuman", "product_name": "Madu Hutan Murni 500g", "quantity": 20, "unit_price": 175000, "discount": 0.00, "sales_rep": "Budi Santoso", "customer_type": "B2C", "payment_method": "COD", "sales_channel": "Online" },
  { "id": "TXN043", "date": "2024-05-08", "region": "Kalimantan", "product_category": "Fashion", "product_name": "Jaket Kulit Premium", "quantity": 4, "unit_price": 850000, "discount": 0.10, "sales_rep": "Citra Dewi", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN044", "date": "2024-05-11", "region": "Sulawesi", "product_category": "Perabot", "product_name": "Rak Buku Minimalis", "quantity": 3, "unit_price": 1800000, "discount": 0.05, "sales_rep": "Dian Pratiwi", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN045", "date": "2024-05-14", "region": "Jawa", "product_category": "Kesehatan", "product_name": "Timbangan Digital Smart", "quantity": 12, "unit_price": 650000, "discount": 0.05, "sales_rep": "Eko Prabowo", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN046", "date": "2024-05-17", "region": "Sumatera", "product_category": "Elektronik", "product_name": "Kamera Mirrorless", "quantity": 1, "unit_price": 18500000, "discount": 0.07, "sales_rep": "Fitri Handayani", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Online" },
  { "id": "TXN047", "date": "2024-05-20", "region": "Jawa", "product_category": "Makanan & Minuman", "product_name": "Paket Snack Premium", "quantity": 30, "unit_price": 150000, "discount": 0.00, "sales_rep": "Galih Permana", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN048", "date": "2024-05-23", "region": "Bali", "product_category": "Fashion", "product_name": "Dress Batik Modern", "quantity": 8, "unit_price": 550000, "discount": 0.15, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN049", "date": "2024-05-26", "region": "Kalimantan", "product_category": "Perabot", "product_name": "Tempat Tidur Queen Size", "quantity": 1, "unit_price": 8500000, "discount": 0.08, "sales_rep": "Indah Lestari", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN050", "date": "2024-05-29", "region": "Sulawesi", "product_category": "Elektronik", "product_name": "Headphone Noise Cancel", "quantity": 5, "unit_price": 2300000, "discount": 0.10, "sales_rep": "Joko Susilo", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN051", "date": "2024-06-02", "region": "Jawa", "product_category": "Elektronik", "product_name": "Smart TV 55 inch", "quantity": 3, "unit_price": 9800000, "discount": 0.10, "sales_rep": "Andi Saputra", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN052", "date": "2024-06-05", "region": "Sumatera", "product_category": "Makanan & Minuman", "product_name": "Teh Organik Premium", "quantity": 50, "unit_price": 95000, "discount": 0.00, "sales_rep": "Budi Santoso", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN053", "date": "2024-06-08", "region": "Kalimantan", "product_category": "Fashion", "product_name": "Celana Jeans Premium", "quantity": 10, "unit_price": 680000, "discount": 0.10, "sales_rep": "Citra Dewi", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Marketplace" },
  { "id": "TXN054", "date": "2024-06-11", "region": "Bali", "product_category": "Kesehatan", "product_name": "Masker N95 Box", "quantity": 30, "unit_price": 85000, "discount": 0.00, "sales_rep": "Dian Pratiwi", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN055", "date": "2024-06-14", "region": "Sulawesi", "product_category": "Perabot", "product_name": "Kursi Gaming Ergonomis", "quantity": 2, "unit_price": 4800000, "discount": 0.08, "sales_rep": "Eko Prabowo", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN056", "date": "2024-06-17", "region": "Jawa", "product_category": "Elektronik", "product_name": "Tablet S8", "quantity": 4, "unit_price": 6500000, "discount": 0.08, "sales_rep": "Fitri Handayani", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Online" },
  { "id": "TXN057", "date": "2024-06-20", "region": "Sumatera", "product_category": "Makanan & Minuman", "product_name": "Kopi Arabika Spesial", "quantity": 20, "unit_price": 280000, "discount": 0.00, "sales_rep": "Galih Permana", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN058", "date": "2024-06-23", "region": "Jawa", "product_category": "Fashion", "product_name": "Kemeja Batik Eksklusif", "quantity": 15, "unit_price": 450000, "discount": 0.10, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN059", "date": "2024-06-26", "region": "Kalimantan", "product_category": "Perabot", "product_name": "Meja Kerja Ergonomis", "quantity": 3, "unit_price": 3500000, "discount": 0.05, "sales_rep": "Indah Lestari", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Online" },
  { "id": "TXN060", "date": "2024-06-29", "region": "Bali", "product_category": "Kesehatan", "product_name": "Blender Smoothie 1000W", "quantity": 6, "unit_price": 890000, "discount": 0.07, "sales_rep": "Joko Susilo", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN061", "date": "2024-07-03", "region": "Jawa", "product_category": "Elektronik", "product_name": "Laptop Pro 15", "quantity": 4, "unit_price": 12500000, "discount": 0.05, "sales_rep": "Andi Saputra", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Online" },
  { "id": "TXN062", "date": "2024-07-06", "region": "Sulawesi", "product_category": "Makanan & Minuman", "product_name": "Cokelat Premium Import", "quantity": 40, "unit_price": 195000, "discount": 0.05, "sales_rep": "Budi Santoso", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN063", "date": "2024-07-09", "region": "Sumatera", "product_category": "Fashion", "product_name": "Sepatu Lari Pro", "quantity": 6, "unit_price": 1200000, "discount": 0.15, "sales_rep": "Citra Dewi", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN064", "date": "2024-07-12", "region": "Kalimantan", "product_category": "Kesehatan", "product_name": "Oximeter Digital", "quantity": 20, "unit_price": 320000, "discount": 0.05, "sales_rep": "Dian Pratiwi", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN065", "date": "2024-07-15", "region": "Bali", "product_category": "Elektronik", "product_name": "Speaker Bluetooth Portable", "quantity": 8, "unit_price": 1450000, "discount": 0.10, "sales_rep": "Eko Prabowo", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN066", "date": "2024-07-18", "region": "Jawa", "product_category": "Perabot", "product_name": "Sofa Minimalis", "quantity": 2, "unit_price": 4200000, "discount": 0.08, "sales_rep": "Fitri Handayani", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN067", "date": "2024-07-21", "region": "Sumatera", "product_category": "Makanan & Minuman", "product_name": "Susu UHT Full Cream Karton", "quantity": 80, "unit_price": 55000, "discount": 0.00, "sales_rep": "Galih Permana", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN068", "date": "2024-07-24", "region": "Sulawesi", "product_category": "Fashion", "product_name": "Tas Ransel Premium", "quantity": 7, "unit_price": 780000, "discount": 0.10, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN069", "date": "2024-07-27", "region": "Jawa", "product_category": "Kesehatan", "product_name": "Suplemen Vitamin C", "quantity": 50, "unit_price": 120000, "discount": 0.05, "sales_rep": "Indah Lestari", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN070", "date": "2024-07-30", "region": "Bali", "product_category": "Perabot", "product_name": "Meja Makan 6 Kursi", "quantity": 1, "unit_price": 11500000, "discount": 0.08, "sales_rep": "Joko Susilo", "customer_type": "B2C", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN071", "date": "2024-08-02", "region": "Jawa", "product_category": "Elektronik", "product_name": "Smartphone X12", "quantity": 7, "unit_price": 7800000, "discount": 0.07, "sales_rep": "Andi Saputra", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Marketplace" },
  { "id": "TXN072", "date": "2024-08-05", "region": "Kalimantan", "product_category": "Makanan & Minuman", "product_name": "Granola Bar Set 12pcs", "quantity": 45, "unit_price": 85000, "discount": 0.05, "sales_rep": "Budi Santoso", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN073", "date": "2024-08-08", "region": "Sumatera", "product_category": "Perabot", "product_name": "Lemari Pakaian 3 Pintu", "quantity": 2, "unit_price": 5800000, "discount": 0.05, "sales_rep": "Citra Dewi", "customer_type": "B2C", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN074", "date": "2024-08-11", "region": "Jawa", "product_category": "Fashion", "product_name": "Baju Koko Eksklusif", "quantity": 25, "unit_price": 380000, "discount": 0.15, "sales_rep": "Dian Pratiwi", "customer_type": "B2C", "payment_method": "COD", "sales_channel": "Marketplace" },
  { "id": "TXN075", "date": "2024-08-14", "region": "Sulawesi", "product_category": "Elektronik", "product_name": "Kamera Mirrorless", "quantity": 2, "unit_price": 18500000, "discount": 0.07, "sales_rep": "Eko Prabowo", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Online" },
  { "id": "TXN076", "date": "2024-08-17", "region": "Bali", "product_category": "Kesehatan", "product_name": "Timbangan Digital Smart", "quantity": 10, "unit_price": 650000, "discount": 0.05, "sales_rep": "Fitri Handayani", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN077", "date": "2024-08-20", "region": "Kalimantan", "product_category": "Makanan & Minuman", "product_name": "Madu Hutan Murni 500g", "quantity": 35, "unit_price": 175000, "discount": 0.00, "sales_rep": "Galih Permana", "customer_type": "B2C", "payment_method": "COD", "sales_channel": "Online" },
  { "id": "TXN078", "date": "2024-08-23", "region": "Jawa", "product_category": "Elektronik", "product_name": "Drone Mini Pro", "quantity": 3, "unit_price": 8900000, "discount": 0.07, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Online" },
  { "id": "TXN079", "date": "2024-08-26", "region": "Sumatera", "product_category": "Fashion", "product_name": "Sneakers Premium Brand", "quantity": 10, "unit_price": 1650000, "discount": 0.10, "sales_rep": "Indah Lestari", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN080", "date": "2024-08-29", "region": "Sulawesi", "product_category": "Perabot", "product_name": "Rak Buku Minimalis", "quantity": 5, "unit_price": 1800000, "discount": 0.05, "sales_rep": "Joko Susilo", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN081", "date": "2024-09-03", "region": "Jawa", "product_category": "Elektronik", "product_name": "Tablet S8", "quantity": 6, "unit_price": 6500000, "discount": 0.08, "sales_rep": "Andi Saputra", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Online" },
  { "id": "TXN082", "date": "2024-09-06", "region": "Bali", "product_category": "Makanan & Minuman", "product_name": "Teh Organik Premium", "quantity": 60, "unit_price": 95000, "discount": 0.00, "sales_rep": "Budi Santoso", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN083", "date": "2024-09-09", "region": "Kalimantan", "product_category": "Fashion", "product_name": "Kemeja Batik Eksklusif", "quantity": 18, "unit_price": 450000, "discount": 0.10, "sales_rep": "Citra Dewi", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN084", "date": "2024-09-12", "region": "Sulawesi", "product_category": "Perabot", "product_name": "Sofa Minimalis", "quantity": 3, "unit_price": 4200000, "discount": 0.08, "sales_rep": "Dian Pratiwi", "customer_type": "B2C", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN085", "date": "2024-09-15", "region": "Jawa", "product_category": "Kesehatan", "product_name": "Masker N95 Box", "quantity": 40, "unit_price": 85000, "discount": 0.00, "sales_rep": "Eko Prabowo", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN086", "date": "2024-09-18", "region": "Sumatera", "product_category": "Elektronik", "product_name": "Smart TV 55 inch", "quantity": 2, "unit_price": 9800000, "discount": 0.10, "sales_rep": "Fitri Handayani", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN087", "date": "2024-09-21", "region": "Jawa", "product_category": "Makanan & Minuman", "product_name": "Paket Snack Premium", "quantity": 40, "unit_price": 150000, "discount": 0.00, "sales_rep": "Galih Permana", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN088", "date": "2024-09-24", "region": "Bali", "product_category": "Fashion", "product_name": "Jaket Kulit Premium", "quantity": 5, "unit_price": 850000, "discount": 0.10, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN089", "date": "2024-09-27", "region": "Kalimantan", "product_category": "Perabot", "product_name": "Kursi Gaming Ergonomis", "quantity": 3, "unit_price": 4800000, "discount": 0.08, "sales_rep": "Indah Lestari", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN090", "date": "2024-09-30", "region": "Sulawesi", "product_category": "Kesehatan", "product_name": "Blender Smoothie 1000W", "quantity": 7, "unit_price": 890000, "discount": 0.07, "sales_rep": "Joko Susilo", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN091", "date": "2024-10-03", "region": "Jawa", "product_category": "Elektronik", "product_name": "Laptop Pro 15", "quantity": 5, "unit_price": 12500000, "discount": 0.05, "sales_rep": "Andi Saputra", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Online" },
  { "id": "TXN092", "date": "2024-10-06", "region": "Sumatera", "product_category": "Makanan & Minuman", "product_name": "Cokelat Premium Import", "quantity": 30, "unit_price": 195000, "discount": 0.05, "sales_rep": "Budi Santoso", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN093", "date": "2024-10-09", "region": "Jawa", "product_category": "Fashion", "product_name": "Dress Batik Modern", "quantity": 12, "unit_price": 550000, "discount": 0.15, "sales_rep": "Citra Dewi", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Marketplace" },
  { "id": "TXN094", "date": "2024-10-12", "region": "Kalimantan", "product_category": "Kesehatan", "product_name": "Oximeter Digital", "quantity": 25, "unit_price": 320000, "discount": 0.05, "sales_rep": "Dian Pratiwi", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN095", "date": "2024-10-15", "region": "Sulawesi", "product_category": "Perabot", "product_name": "Meja Kerja Ergonomis", "quantity": 4, "unit_price": 3500000, "discount": 0.05, "sales_rep": "Eko Prabowo", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Online" },
  { "id": "TXN096", "date": "2024-10-18", "region": "Bali", "product_category": "Elektronik", "product_name": "Headphone Noise Cancel", "quantity": 6, "unit_price": 2300000, "discount": 0.10, "sales_rep": "Fitri Handayani", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN097", "date": "2024-10-21", "region": "Jawa", "product_category": "Makanan & Minuman", "product_name": "Kopi Arabika Spesial", "quantity": 30, "unit_price": 280000, "discount": 0.00, "sales_rep": "Galih Permana", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN098", "date": "2024-10-24", "region": "Sumatera", "product_category": "Fashion", "product_name": "Sepatu Lari Pro", "quantity": 8, "unit_price": 1200000, "discount": 0.15, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN099", "date": "2024-10-27", "region": "Jawa", "product_category": "Kesehatan", "product_name": "Suplemen Vitamin C", "quantity": 60, "unit_price": 120000, "discount": 0.05, "sales_rep": "Indah Lestari", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN100", "date": "2024-10-30", "region": "Bali", "product_category": "Perabot", "product_name": "Tempat Tidur Queen Size", "quantity": 1, "unit_price": 8500000, "discount": 0.08, "sales_rep": "Joko Susilo", "customer_type": "B2C", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN101", "date": "2024-11-02", "region": "Jawa", "product_category": "Elektronik", "product_name": "Smartphone X12", "quantity": 8, "unit_price": 7800000, "discount": 0.07, "sales_rep": "Andi Saputra", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Marketplace" },
  { "id": "TXN102", "date": "2024-11-05", "region": "Sulawesi", "product_category": "Makanan & Minuman", "product_name": "Granola Bar Set 12pcs", "quantity": 50, "unit_price": 85000, "discount": 0.05, "sales_rep": "Budi Santoso", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" },
  { "id": "TXN103", "date": "2024-11-08", "region": "Kalimantan", "product_category": "Fashion", "product_name": "Tas Ransel Premium", "quantity": 8, "unit_price": 780000, "discount": 0.10, "sales_rep": "Citra Dewi", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN104", "date": "2024-11-11", "region": "Jawa", "product_category": "Perabot", "product_name": "Meja Makan 6 Kursi", "quantity": 2, "unit_price": 11500000, "discount": 0.08, "sales_rep": "Dian Pratiwi", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN105", "date": "2024-11-14", "region": "Sumatera", "product_category": "Kesehatan", "product_name": "Kursi Pijat Portable", "quantity": 4, "unit_price": 2800000, "discount": 0.10, "sales_rep": "Eko Prabowo", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Online" },
  { "id": "TXN106", "date": "2024-11-17", "region": "Bali", "product_category": "Elektronik", "product_name": "Kamera Mirrorless", "quantity": 2, "unit_price": 18500000, "discount": 0.07, "sales_rep": "Fitri Handayani", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Online" },
  { "id": "TXN107", "date": "2024-11-20", "region": "Jawa", "product_category": "Makanan & Minuman", "product_name": "Madu Hutan Murni 500g", "quantity": 45, "unit_price": 175000, "discount": 0.00, "sales_rep": "Galih Permana", "customer_type": "B2C", "payment_method": "COD", "sales_channel": "Online" },
  { "id": "TXN108", "date": "2024-11-23", "region": "Kalimantan", "product_category": "Fashion", "product_name": "Sneakers Premium Brand", "quantity": 12, "unit_price": 1650000, "discount": 0.10, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Marketplace" },
  { "id": "TXN109", "date": "2024-11-26", "region": "Sulawesi", "product_category": "Perabot", "product_name": "Sofa Minimalis", "quantity": 3, "unit_price": 4200000, "discount": 0.08, "sales_rep": "Indah Lestari", "customer_type": "B2C", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN110", "date": "2024-11-29", "region": "Jawa", "product_category": "Elektronik", "product_name": "Drone Mini Pro", "quantity": 4, "unit_price": 8900000, "discount": 0.07, "sales_rep": "Joko Susilo", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Online" },
  { "id": "TXN111", "date": "2024-12-02", "region": "Jawa", "product_category": "Elektronik", "product_name": "Laptop Pro 15", "quantity": 6, "unit_price": 12500000, "discount": 0.05, "sales_rep": "Andi Saputra", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Online" },
  { "id": "TXN112", "date": "2024-12-05", "region": "Bali", "product_category": "Makanan & Minuman", "product_name": "Teh Organik Premium", "quantity": 70, "unit_price": 95000, "discount": 0.00, "sales_rep": "Budi Santoso", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN113", "date": "2024-12-08", "region": "Sumatera", "product_category": "Fashion", "product_name": "Celana Jeans Premium", "quantity": 15, "unit_price": 680000, "discount": 0.10, "sales_rep": "Citra Dewi", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Marketplace" },
  { "id": "TXN114", "date": "2024-12-11", "region": "Kalimantan", "product_category": "Kesehatan", "product_name": "Masker N95 Box", "quantity": 50, "unit_price": 85000, "discount": 0.00, "sales_rep": "Dian Pratiwi", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN115", "date": "2024-12-14", "region": "Sulawesi", "product_category": "Perabot", "product_name": "Lemari Pakaian 3 Pintu", "quantity": 2, "unit_price": 5800000, "discount": 0.05, "sales_rep": "Eko Prabowo", "customer_type": "B2C", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN116", "date": "2024-12-17", "region": "Jawa", "product_category": "Elektronik", "product_name": "Smart TV 55 inch", "quantity": 4, "unit_price": 9800000, "discount": 0.10, "sales_rep": "Fitri Handayani", "customer_type": "B2C", "payment_method": "Kartu Kredit", "sales_channel": "Offline" },
  { "id": "TXN117", "date": "2024-12-20", "region": "Jawa", "product_category": "Makanan & Minuman", "product_name": "Paket Snack Premium", "quantity": 50, "unit_price": 150000, "discount": 0.00, "sales_rep": "Galih Permana", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Distributor" },
  { "id": "TXN118", "date": "2024-12-23", "region": "Sumatera", "product_category": "Fashion", "product_name": "Baju Koko Eksklusif", "quantity": 20, "unit_price": 380000, "discount": 0.15, "sales_rep": "Hendra Wijaya", "customer_type": "B2C", "payment_method": "COD", "sales_channel": "Marketplace" },
  { "id": "TXN119", "date": "2024-12-26", "region": "Kalimantan", "product_category": "Perabot", "product_name": "Tempat Tidur Queen Size", "quantity": 2, "unit_price": 8500000, "discount": 0.08, "sales_rep": "Indah Lestari", "customer_type": "B2B", "payment_method": "Transfer Bank", "sales_channel": "Offline" },
  { "id": "TXN120", "date": "2024-12-29", "region": "Bali", "product_category": "Elektronik", "product_name": "Headphone Noise Cancel", "quantity": 7, "unit_price": 2300000, "discount": 0.10, "sales_rep": "Joko Susilo", "customer_type": "B2C", "payment_method": "Dompet Digital", "sales_channel": "Online" }
];

// ============================================================
// KONSTANTA WARNA (palette konsisten)
// ============================================================
const PALETTE = {
  blue:    '#3b82f6',
  emerald: '#10b981',
  violet:  '#8b5cf6',
  amber:   '#f59e0b',
  rose:    '#f43f5e',
  cyan:    '#06b6d4',
  indigo:  '#6366f1',
  teal:    '#14b8a6',
  orange:  '#f97316',
  pink:    '#ec4899',
};

// Array warna untuk chart multi-series
const COLOR_ARRAY = Object.values(PALETTE);

// Warna semi-transparan untuk area/bar charts
const toRgba = (hex, alpha = 0.7) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};

// ============================================================
// STATE GLOBAL
// ============================================================
let rawData      = [];   // data mentah dari JSON
let filteredData = [];   // data setelah filter diterapkan
let chartInstances = {}; // menyimpan instance Chart.js agar bisa di-destroy sebelum re-render

// ============================================================
// ENTRY POINT — Jalankan setelah DOM siap
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Data di-embed sebagai konstanta SALES_DATA di atas —
  // tidak perlu fetch sehingga bekerja via file:// maupun http://
  rawData = SALES_DATA;
  initFilters();
  applyFilters();
});

// ============================================================
// 2. INISIASI FILTER — isi dropdown dari unique values
// ============================================================
function initFilters() {
  // Ekstrak unique values untuk tiap dimensi filter
  const regions       = [...new Set(rawData.map(d => d.region))].sort();
  const categories    = [...new Set(rawData.map(d => d.product_category))].sort();
  const customerTypes = [...new Set(rawData.map(d => d.customer_type))].sort();
  const channels      = [...new Set(rawData.map(d => d.sales_channel))].sort();

  populateSelect('filterRegion',       regions,       'Semua Region');
  populateSelect('filterCategory',     categories,    'Semua Kategori');
  populateSelect('filterCustomerType', customerTypes, 'Semua Tipe');
  populateSelect('filterChannel',      channels,      'Semua Channel');

  // Event listener untuk setiap filter dropdown
  ['filterRegion', 'filterCategory', 'filterCustomerType', 'filterChannel'].forEach(id => {
    document.getElementById(id).addEventListener('change', applyFilters);
  });

  // Tombol reset
  document.getElementById('btnResetFilter').addEventListener('click', resetFilters);
}

/**
 * Mengisi elemen <select> dengan opsi dari array values.
 * @param {string} selectId   - ID elemen select
 * @param {string[]} values   - Array nilai unik
 * @param {string} defaultLabel - Label opsi pertama (all)
 */
function populateSelect(selectId, values, defaultLabel) {
  const select = document.getElementById(selectId);
  // Bersihkan opsi lama kecuali opsi "all"
  select.innerHTML = `<option value="all">${defaultLabel}</option>`;
  values.forEach(val => {
    const opt = document.createElement('option');
    opt.value = val;
    opt.textContent = val;
    select.appendChild(opt);
  });
}

// ============================================================
// 3. TERAPKAN FILTER & RENDER ULANG DASHBOARD
// ============================================================
function applyFilters() {
  // Baca nilai filter aktif
  const region   = document.getElementById('filterRegion').value;
  const category = document.getElementById('filterCategory').value;
  const custType = document.getElementById('filterCustomerType').value;
  const channel  = document.getElementById('filterChannel').value;

  // Filter data berdasarkan semua dimensi aktif
  filteredData = rawData.filter(d => {
    return (region   === 'all' || d.region           === region)
        && (category === 'all' || d.product_category === category)
        && (custType === 'all' || d.customer_type    === custType)
        && (channel  === 'all' || d.sales_channel    === channel);
  });

  // Update info jumlah data aktif di header
  document.getElementById('activeDataCount').textContent =
    `${filteredData.length} dari ${rawData.length} transaksi ditampilkan`;

  // Render KPI dan semua chart
  renderKPIs();
  renderSalesTrend();
  renderRegionChart();
  renderCategoryChart();
  renderQtyCategoryChart();
  renderSalesRepChart();
  renderCustomerTypeChart();
  renderPaymentChart();
  renderChannelChart();
  renderScatterChart();
  renderTop10Chart();
}

/**
 * Reset semua filter ke nilai default "all"
 */
function resetFilters() {
  ['filterRegion', 'filterCategory', 'filterCustomerType', 'filterChannel'].forEach(id => {
    document.getElementById(id).value = 'all';
  });
  applyFilters();
}

// ============================================================
// 4. HITUNG REVENUE BERSIH PER TRANSAKSI
//    Revenue = quantity × unit_price × (1 - discount)
// ============================================================
function calcRevenue(txn) {
  return txn.quantity * txn.unit_price * (1 - txn.discount);
}

// ============================================================
// 5. RENDER KPI CARDS
// ============================================================
function renderKPIs() {
  if (filteredData.length === 0) {
    document.getElementById('kpiRevenue').textContent      = 'Rp 0';
    document.getElementById('kpiTransactions').textContent = '0';
    document.getElementById('kpiQuantity').textContent     = '0';
    document.getElementById('kpiDiscount').textContent     = '0%';
    return;
  }

  const totalRevenue    = filteredData.reduce((sum, d) => sum + calcRevenue(d), 0);
  const totalQty        = filteredData.reduce((sum, d) => sum + d.quantity, 0);
  const avgDiscount     = filteredData.reduce((sum, d) => sum + d.discount, 0) / filteredData.length;

  document.getElementById('kpiRevenue').textContent      = formatRupiah(totalRevenue);
  document.getElementById('kpiTransactions').textContent = filteredData.length.toLocaleString('id-ID');
  document.getElementById('kpiQuantity').textContent     = totalQty.toLocaleString('id-ID');
  document.getElementById('kpiDiscount').textContent     = `${(avgDiscount * 100).toFixed(1)}%`;
}

// ============================================================
// 6. HELPER: Destroy chart sebelum re-render
// ============================================================
function destroyChart(key) {
  if (chartInstances[key]) {
    chartInstances[key].destroy();
    delete chartInstances[key];
  }
}

// ============================================================
// 7. HELPER: Default Chart.js options (clean, modern)
// ============================================================
function defaultOptions(yLabel = 'Nilai (Rp)') {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#1f2937',
        titleColor: '#f9fafb',
        bodyColor: '#d1d5db',
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: ctx => ` ${formatRupiah(ctx.parsed.y ?? ctx.parsed)}`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#6b7280', font: { size: 11 } }
      },
      y: {
        grid: { color: '#f3f4f6' },
        ticks: {
          color: '#6b7280',
          font: { size: 11 },
          callback: v => formatRupiahShort(v)
        },
        title: { display: false }
      }
    }
  };
}

// ============================================================
// 8. CHART: Tren Penjualan Bulanan (Line)
// ============================================================
function renderSalesTrend() {
  destroyChart('salesTrend');

  // Kelompokkan revenue per bulan
  const monthMap = {};
  filteredData.forEach(d => {
    const month = d.date.substring(0, 7); // "YYYY-MM"
    monthMap[month] = (monthMap[month] || 0) + calcRevenue(d);
  });

  const sortedMonths = Object.keys(monthMap).sort();
  const labels = sortedMonths.map(m => {
    const [y, mo] = m.split('-');
    return new Date(y, mo - 1).toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
  });
  const values = sortedMonths.map(m => monthMap[m]);

  const ctx = document.getElementById('chartSalesTrend').getContext('2d');
  chartInstances.salesTrend = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Revenue',
        data: values,
        borderColor: PALETTE.blue,
        backgroundColor: toRgba(PALETTE.blue, 0.08),
        fill: true,
        tension: 0.4,
        pointBackgroundColor: PALETTE.blue,
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2.5,
      }]
    },
    options: {
      ...defaultOptions(),
      plugins: {
        ...defaultOptions().plugins,
        legend: { display: false }
      }
    }
  });
}

// ============================================================
// 9. CHART: Revenue per Region (Horizontal Bar)
// ============================================================
function renderRegionChart() {
  destroyChart('region');

  const regionMap = {};
  filteredData.forEach(d => {
    regionMap[d.region] = (regionMap[d.region] || 0) + calcRevenue(d);
  });

  const sorted = Object.entries(regionMap).sort((a, b) => b[1] - a[1]);
  const labels = sorted.map(e => e[0]);
  const values = sorted.map(e => e[1]);
  const colors = labels.map((_, i) => toRgba(COLOR_ARRAY[i % COLOR_ARRAY.length], 0.85));
  const borders = labels.map((_, i) => COLOR_ARRAY[i % COLOR_ARRAY.length]);

  const ctx = document.getElementById('chartRegion').getContext('2d');
  chartInstances.region = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderColor: borders,
        borderWidth: 2,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: { font: { size: 11 }, color: '#6b7280', padding: 10, boxWidth: 12 }
        },
        tooltip: {
          backgroundColor: '#1f2937',
          callbacks: {
            label: ctx => ` ${ctx.label}: ${formatRupiah(ctx.parsed)}`
          }
        }
      }
    }
  });
}

// ============================================================
// 10. CHART: Revenue per Kategori Produk (Bar)
// ============================================================
function renderCategoryChart() {
  destroyChart('category');

  const catMap = {};
  filteredData.forEach(d => {
    catMap[d.product_category] = (catMap[d.product_category] || 0) + calcRevenue(d);
  });

  const sorted = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const labels = sorted.map(e => e[0]);
  const values = sorted.map(e => e[1]);

  const ctx = document.getElementById('chartCategory').getContext('2d');
  chartInstances.category = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Revenue',
        data: values,
        backgroundColor: labels.map((_, i) => toRgba(COLOR_ARRAY[i % COLOR_ARRAY.length], 0.75)),
        borderColor: labels.map((_, i) => COLOR_ARRAY[i % COLOR_ARRAY.length]),
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: defaultOptions()
  });
}

// ============================================================
// 11. CHART: Quantity Terjual per Kategori (Horizontal Bar)
// ============================================================
function renderQtyCategoryChart() {
  destroyChart('qtyCategory');

  const qtyMap = {};
  filteredData.forEach(d => {
    qtyMap[d.product_category] = (qtyMap[d.product_category] || 0) + d.quantity;
  });

  const sorted = Object.entries(qtyMap).sort((a, b) => b[1] - a[1]);
  const labels = sorted.map(e => e[0]);
  const values = sorted.map(e => e[1]);

  const ctx = document.getElementById('chartQtyCategory').getContext('2d');
  chartInstances.qtyCategory = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Quantity',
        data: values,
        backgroundColor: labels.map((_, i) => toRgba(COLOR_ARRAY[(i + 3) % COLOR_ARRAY.length], 0.75)),
        borderColor: labels.map((_, i) => COLOR_ARRAY[(i + 3) % COLOR_ARRAY.length]),
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: {
      ...defaultOptions('Quantity'),
      indexAxis: 'y',   // Horizontal bar
      plugins: {
        ...defaultOptions().plugins,
        tooltip: {
          backgroundColor: '#1f2937',
          callbacks: {
            label: ctx => ` Qty: ${ctx.parsed.x.toLocaleString('id-ID')} unit`
          }
        }
      },
      scales: {
        x: {
          grid: { color: '#f3f4f6' },
          ticks: { color: '#6b7280', font: { size: 11 } }
        },
        y: {
          grid: { display: false },
          ticks: { color: '#6b7280', font: { size: 11 } }
        }
      }
    }
  });
}

// ============================================================
// 12. CHART: Performa Sales Representative (Bar)
// ============================================================
function renderSalesRepChart() {
  destroyChart('salesRep');

  const repMap = {};
  filteredData.forEach(d => {
    repMap[d.sales_rep] = (repMap[d.sales_rep] || 0) + calcRevenue(d);
  });

  const sorted = Object.entries(repMap).sort((a, b) => b[1] - a[1]);
  const labels = sorted.map(e => e[0]);
  const values = sorted.map(e => e[1]);

  const ctx = document.getElementById('chartSalesRep').getContext('2d');
  chartInstances.salesRep = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Revenue',
        data: values,
        backgroundColor: labels.map((_, i) => toRgba(COLOR_ARRAY[(i + 5) % COLOR_ARRAY.length], 0.75)),
        borderColor: labels.map((_, i) => COLOR_ARRAY[(i + 5) % COLOR_ARRAY.length]),
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: defaultOptions()
  });
}

// ============================================================
// 13. CHART: Distribusi Tipe Pelanggan (Pie)
// ============================================================
function renderCustomerTypeChart() {
  destroyChart('customerType');

  const typeMap = {};
  filteredData.forEach(d => {
    typeMap[d.customer_type] = (typeMap[d.customer_type] || 0) + 1;
  });

  const labels = Object.keys(typeMap);
  const values = Object.values(typeMap);
  const colors = [toRgba(PALETTE.blue, 0.85), toRgba(PALETTE.emerald, 0.85)];
  const borders = [PALETTE.blue, PALETTE.emerald];

  const ctx = document.getElementById('chartCustomerType').getContext('2d');
  chartInstances.customerType = new Chart(ctx, {
    type: 'pie',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderColor: borders,
        borderWidth: 2,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: { font: { size: 11 }, color: '#6b7280', padding: 12, boxWidth: 12 }
        },
        tooltip: {
          backgroundColor: '#1f2937',
          callbacks: {
            label: ctx => ` ${ctx.label}: ${ctx.parsed} transaksi`
          }
        }
      }
    }
  });
}

// ============================================================
// 14. CHART: Metode Pembayaran (Doughnut)
// ============================================================
function renderPaymentChart() {
  destroyChart('payment');

  const payMap = {};
  filteredData.forEach(d => {
    payMap[d.payment_method] = (payMap[d.payment_method] || 0) + 1;
  });

  const sorted  = Object.entries(payMap).sort((a, b) => b[1] - a[1]);
  const labels  = sorted.map(e => e[0]);
  const values  = sorted.map(e => e[1]);
  const bgColors = labels.map((_, i) => toRgba(COLOR_ARRAY[i % COLOR_ARRAY.length], 0.8));
  const bdColors = labels.map((_, i) => COLOR_ARRAY[i % COLOR_ARRAY.length]);

  const ctx = document.getElementById('chartPayment').getContext('2d');
  chartInstances.payment = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: bgColors,
        borderColor: bdColors,
        borderWidth: 2,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: { font: { size: 10 }, color: '#6b7280', padding: 8, boxWidth: 10 }
        },
        tooltip: {
          backgroundColor: '#1f2937',
          callbacks: {
            label: ctx => ` ${ctx.label}: ${ctx.parsed} transaksi`
          }
        }
      }
    }
  });
}

// ============================================================
// 15. CHART: Distribusi Sales Channel (Pie)
// ============================================================
function renderChannelChart() {
  destroyChart('channel');

  const chanMap = {};
  filteredData.forEach(d => {
    chanMap[d.sales_channel] = (chanMap[d.sales_channel] || 0) + 1;
  });

  const sorted  = Object.entries(chanMap).sort((a, b) => b[1] - a[1]);
  const labels  = sorted.map(e => e[0]);
  const values  = sorted.map(e => e[1]);
  const channelColors = [PALETTE.violet, PALETTE.cyan, PALETTE.amber, PALETTE.rose];
  const bgColors = labels.map((_, i) => toRgba(channelColors[i % channelColors.length], 0.82));
  const bdColors = labels.map((_, i) => channelColors[i % channelColors.length]);

  const ctx = document.getElementById('chartChannel').getContext('2d');
  chartInstances.channel = new Chart(ctx, {
    type: 'pie',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: bgColors,
        borderColor: bdColors,
        borderWidth: 2,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: { font: { size: 11 }, color: '#6b7280', padding: 12, boxWidth: 12 }
        },
        tooltip: {
          backgroundColor: '#1f2937',
          callbacks: {
            label: ctx => ` ${ctx.label}: ${ctx.parsed} transaksi`
          }
        }
      }
    }
  });
}

// ============================================================
// 16. CHART: Diskon vs Revenue — Scatter Plot
// ============================================================
function renderScatterChart() {
  destroyChart('scatter');

  // Setiap titik = 1 transaksi: x = diskon (%), y = revenue
  const points = filteredData.map(d => ({
    x: parseFloat((d.discount * 100).toFixed(1)),
    y: calcRevenue(d)
  }));

  const ctx = document.getElementById('chartScatter').getContext('2d');
  chartInstances.scatter = new Chart(ctx, {
    type: 'scatter',
    data: {
      datasets: [{
        label: 'Transaksi',
        data: points,
        backgroundColor: toRgba(PALETTE.violet, 0.55),
        borderColor: PALETTE.violet,
        borderWidth: 1,
        pointRadius: 5,
        pointHoverRadius: 7,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1f2937',
          callbacks: {
            label: ctx => [
              ` Diskon: ${ctx.parsed.x}%`,
              ` Revenue: ${formatRupiah(ctx.parsed.y)}`
            ]
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Diskon (%)', color: '#9ca3af', font: { size: 11 } },
          grid: { color: '#f3f4f6' },
          ticks: { color: '#6b7280', font: { size: 11 } }
        },
        y: {
          title: { display: true, text: 'Revenue (Rp)', color: '#9ca3af', font: { size: 11 } },
          grid: { color: '#f3f4f6' },
          ticks: {
            color: '#6b7280',
            font: { size: 11 },
            callback: v => formatRupiahShort(v)
          }
        }
      }
    }
  });
}

// ============================================================
// 17. CHART: Top 10 Transaksi Revenue Tertinggi (Horizontal Bar)
// ============================================================
function renderTop10Chart() {
  destroyChart('top10');

  // Sort transaksi by revenue descending, ambil 10 teratas
  const top10 = [...filteredData]
    .map(d => ({ label: `${d.id} – ${d.product_name.substring(0, 18)}`, revenue: calcRevenue(d) }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 10);

  const labels = top10.map(t => t.label);
  const values = top10.map(t => t.revenue);

  const ctx = document.getElementById('chartTop10').getContext('2d');
  chartInstances.top10 = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Revenue',
        data: values,
        backgroundColor: values.map((_, i) => toRgba(COLOR_ARRAY[i % COLOR_ARRAY.length], 0.8)),
        borderColor:      values.map((_, i) => COLOR_ARRAY[i % COLOR_ARRAY.length]),
        borderWidth: 2,
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      ...defaultOptions(),
      indexAxis: 'y',  // Horizontal bar
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1f2937',
          callbacks: {
            label: ctx => ` Revenue: ${formatRupiah(ctx.parsed.x)}`
          }
        }
      },
      scales: {
        x: {
          grid: { color: '#f3f4f6' },
          ticks: {
            color: '#6b7280',
            font: { size: 11 },
            callback: v => formatRupiahShort(v)
          }
        },
        y: {
          grid: { display: false },
          ticks: { color: '#374151', font: { size: 11 } }
        }
      }
    }
  });
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

/**
 * Format angka ke format Rupiah penuh.
 * Contoh: 12500000 → "Rp 12.500.000"
 * @param {number} val
 * @returns {string}
 */
function formatRupiah(val) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(val);
}

/**
 * Format angka ke format singkat untuk label axis.
 * Contoh: 12500000 → "12,5 Jt" | 1500000000 → "1,5 M"
 * @param {number} val
 * @returns {string}
 */
function formatRupiahShort(val) {
  if (val >= 1_000_000_000) return `${(val / 1_000_000_000).toFixed(1)} M`;
  if (val >= 1_000_000)     return `${(val / 1_000_000).toFixed(1)} Jt`;
  if (val >= 1_000)         return `${(val / 1_000).toFixed(0)} Rb`;
  return val.toString();
}
