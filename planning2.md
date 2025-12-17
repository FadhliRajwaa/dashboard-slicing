Kamu adalah Senior Frontend Engineer. Buatkan project frontend menggunakan Vue (disarankan Vue 3 + Vite). Fokus: slicing 1 halaman Dashboard Admin dan integrasi API. Backend TIDAK dikerjakan.

Sumber acuan (WAJIB diikuti):

- Figma: https://www.figma.com/design/IpbHJzL4pX9DD42uqH7HfE/Bullion-Test- Case---Web-Developer?node-id=5-2401&t=M5Y2ogoUYb2HmeBt-1
- API Docs (Postman): https://documenter.getpostman.com/view/22800527/2s9YC4Ts2L#28c9fedc-2602-4ff9-a242-2c6cb605411e
- Base URL: https://api-test.bullionecosystem.com
- Akun admin untuk testing (jangan hardcode di repo; cukup tulis di README untuk local testing):
  email: admin@email.com
  password: admin123
  catatan: encrypt password SHA-256 (ikuti requirement API docs)

SCOPE FINAL (sesuai client):

1) Hanya FRONTEND.
2) Total 1 halaman utama: Dashboard Admin.
3) Di dalam dashboard ada:
   - Tabel/list users (Get Users List dari API)
   - Tombol/aksi “Detail” membuka modal popup detail user (Get Detailed User dari API)
   - Tombol/aksi “Edit” membuka modal popup edit user (Update User via API)
   - Menampilkan Photo Profile user di list (thumbnail) + preview di modal detail
   - Loading state, error state, empty state yang rapi
   - Validasi form untuk Edit (minimal required field + format email bila ada email; detail aturan validasi lihat requirement dokumentasi)
4) Login/Register:
   - Karena client bilang “1 halaman”, jangan buat halaman login/register terpisah.
   - Namun, kalau endpoint list/detail/update butuh token/authorization, buat solusi MINIMAL tanpa menambah “halaman”:
     a) tambahkan “Login Modal” kecil (atau form di drawer) untuk mendapatkan token, simpan token di localStorage,
     b) pasang axios interceptor untuk Authorization header.
   - Jika API ternyata bisa diakses tanpa login, login modal tidak perlu ditampilkan.

TEKNIS IMPLEMENTASI (WAJIB):

- Gunakan Vue 3 + Vite (TypeScript disarankan; jika JS, pastikan rapi).
- Gunakan Vue Router meskipun hanya 1 route ("/" atau "/dashboard") untuk struktur yang baik.
- Gunakan Pinia untuk state (auth/token dan users list/detail).
- Gunakan Axios untuk HTTP client.
- Buat layer api client:
  src/api/http.ts (axios instance + interceptors)
  src/api/users.ts (getUsers, getUserDetail, updateUser)
  src/api/auth.ts (login/register jika dibutuhkan oleh API)
- Gunakan .env:
  VITE_API_BASE_URL=https://api-test.bullionecosystem.com
  Sertakan .env.example
- UI:
  - Ikuti layout dan komponen dari Figma (spacing, typography, button style).
  - Buat komponen reusable:
    components/UserTable.vue
    components/UserDetailModal.vue
    components/UserEditModal.vue
    components/BaseModal.vue
    components/LoadingState.vue / EmptyState.vue / ErrorState.vue
- UX:
  - Saat klik Detail/Edit: fetch detail (jika belum ada), tampilkan skeleton/loading di modal.
  - Edit modal: submit disabled saat loading; tampilkan error message dari API.
  - Setelah update sukses: tutup modal + refresh data list/detail (atau patch state).
- Pastikan form edit punya validasi:
  - Required pada field penting.
  - Email harus format email jika ada field email.
  - Jika ada password field (opsional tergantung API docs), minimal 8 karakter; aturan lengkap ikuti requirement.
- Dokumentasikan cara run di README:
  npm install
  npm run dev
  cara set env
  catatan auth/token berdasarkan API docs

DELIVERABLE:

- Source code lengkap (struktur folder rapi).
- README.md (setup, env, flow auth, cara testing).
- Build berhasil dijalankan.

OUTPUT YANG AKU MAU DARI KAMU:

1) Buat semua file project (struktur folder + isi file penting).
2) Tulis README lengkap.
3) Pastikan tidak ada placeholder “TODO” yang krusial.
4) Jangan buat backend, jangan buat deployment.

Mulai dari inisialisasi project dan tulis semua kode yang dibutuhkan.
