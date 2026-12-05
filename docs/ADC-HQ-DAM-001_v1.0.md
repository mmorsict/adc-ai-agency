# ADC-HQ-DAM-001 — Dynamic AI Agent Management

- **Document ID:** ADC-HQ-DAM-001
- **Version:** 1.1
- **Project:** AI DIGITAL CREATIVE AGENCY (ADC)
- **Repository:** `mmorsict/adc-agent-hq`
- **Document status:** APPROVED REQUIREMENTS — formal specification
- **Implementation status:** FRONTEND LOCAL PROTOTYPE MERGED TO MAIN; DEPLOYMENT / DEVICE QA PENDING; BACKEND / PRODUCTION GUARANTEES NOT IMPLEMENTED
- **Approval basis:** CEO approval in the project conversation, 4 December 2026
- **Language:** Bahasa Indonesia
- **Change note v1.1:** CEO amendment for strictly sequential, monotonic Agent ID allocation.

---

## 1. Tujuan

Menetapkan sistem pengelolaan AI Agent yang dinamis di ADC HQ. CEO dapat membuat agent baru, mengubah profil, memberi nama custom, mengaktifkan, menonaktifkan, mengarsipkan, memulihkan, dan menghapus agent secara permanen.

Jumlah 12 agent awal merupakan formasi awal, bukan batas maksimum organisasi. Penambahan agent tidak boleh mengubah atau menghapus definisi dan Agent ID yang sudah ada.

## 2. Prinsip dan otoritas

1. CEO adalah satu-satunya pihak yang berwenang mengelola identitas, profil, status, lifecycle, dan penghapusan agent.
2. Agent ID bersifat unik, permanen, dan tidak boleh digunakan ulang.
3. Custom Name ditentukan sendiri oleh CEO; sistem tidak memaksakan daftar nama, preset, atau nama rekomendasi.
4. Perubahan nama tidak mengubah Agent ID, jabatan, departemen, atau riwayat pekerjaan.
5. Semua perubahan penting harus dicatat dalam Activity Logs.
6. Agent baru tidak otomatis menjadi agent operasional hanya karena profilnya berhasil dibuat.
7. Fitur ini tidak mengizinkan autonomous agent-to-agent communication sebelum orchestration benar-benar tersedia dan diuji.
8. Implementasi harus mengikuti batasan proyek: Android-first/Android-only untuk operasional CEO, zero additional capital, prioritas gratis/open-source, dan tidak mengaktifkan billing tanpa persetujuan CEO.

## 3. Identitas Agent

Setiap agent memiliki bidang identitas terpisah:

| Field | Aturan |
|---|---|
| Agent ID | Dibuat sistem, unik, permanen, tidak dapat diedit atau digunakan ulang |
| Custom Name | Diisi dan dapat diubah CEO; bebas, bukan pilihan preset |
| Job Title | Jabatan profesional agent |
| Department | Departemen tempat agent ditugaskan |
| Avatar / Visual Identity | Identitas visual agent, bila fitur visual tersedia |
| Lifecycle Status | Status operasional agent yang dikelola sistem |

### 3.1 Custom Name

- CEO dapat memasukkan nama bebas saat membuat agent.
- CEO dapat mengganti Custom Name kapan saja.
- Nama dapat berupa nama orang, nama panggilan, codename, nama karakter, atau bentuk nama lain yang dipilih CEO.
- Tidak ada daftar nama baku dan sistem tidak boleh mengganti nama pilihan CEO dengan nama rekomendasi.
- Nama duplikat diperbolehkan. Sistem boleh menampilkan peringatan agar CEO dapat membedakan agent, tetapi tidak boleh memblokir penyimpanan hanya karena nama sama.
- Custom Name adalah display name, bukan primary key.
- Riwayat aktivitas harus mempertahankan snapshot nama yang berlaku ketika peristiwa terjadi, selain referensi Agent ID.

### 3.2 Sequential Agent ID Allocation — CEO amendment

1. Setiap Agent baru menerima nomor urut berikutnya setelah nomor Agent ID tertinggi yang pernah diterbitkan.
2. Format ID tetap AG-NNN dengan padding minimum tiga digit; setelah AG-999, nomor berlanjut AG-1000 tanpa reset.
3. Urutan ditentukan oleh nomor tertinggi yang pernah diterbitkan, bukan jumlah Agent aktif, jumlah Agent tersisa, atau urutan alfabetis.
4. ID yang dimiliki Agent aktif, draft, inactive, archived, atau hard-deleted tetap dianggap pernah diterbitkan dan tidak boleh digunakan ulang.
5. Contoh: setelah AG-001 sampai AG-012, Agent baru adalah AG-013. Jika AG-005 diarsipkan atau dihapus permanen, Agent berikutnya tetap AG-014, bukan AG-005.
6. Sistem wajib menyimpan sequence counter dan registry/tombstone seluruh ID yang pernah diterbitkan. Rename, edit, deactivate, archive, restore, dan hard delete tidak boleh mengurangi counter.
7. Pembuatan Agent harus menggunakan operasi alokasi atomik dan unique constraint di backend/database agar dua permintaan bersamaan tidak menghasilkan ID sama.
8. Jika penyimpanan counter/registry gagal, pembuatan Agent harus gagal dengan aman; sistem tidak boleh menebak atau memakai ulang ID.
9. Pada migrasi data lama, sistem harus menghitung nomor tertinggi dari seluruh ID yang sudah ada dan menetapkan nomor berikutnya sebagai nilai lebih besar antara counter tersimpan dan max ID + 1.
10. Di prototype frontend lokal, counter dan registry disimpan di localStorage sebagai simulasi saja. Ini bukan jaminan permanen lintas perangkat, browser, penghapusan data, atau operasi bersamaan. Production guarantee baru dianggap terealisasi setelah backend allocator atomik dan database uniqueness diuji.

## 4. Kelengkapan profil Agent

Setiap agent baru wajib memiliki struktur dokumentasi dengan standar yang sama seperti profil agent lainnya:

1. Agent Identity.
2. Mission Statement.
3. Job Description.
4. Responsibilities.
5. Authority & Limitations.
6. SOPs.
7. Input & Output.
8. KPI & Performance.
9. Reporting Format.
10. Handoff Protocol.
11. Communication Protocol.
12. Permanent Gemini System Prompt.
13. Implementation Guide.
14. CEO Acceptance.

Permanent Gemini System Prompt harus menjadi blok terpisah yang mudah disalin melalui perangkat Android.

Profil dapat disimpan sebagai draft sebelum lengkap. Agent yang belum memenuhi persyaratan konfigurasi, permission, prompt, dan CEO Acceptance tidak boleh ditampilkan sebagai siap menerima pekerjaan. Status kelengkapan profil harus dibedakan dari lifecycle status.

## 5. Operasi pengelolaan Agent

### 5.1 Add Agent

CEO dapat membuat agent baru dengan mengisi identitas dan profil. Sistem harus:

- Menghasilkan Agent ID baru yang belum pernah digunakan.
- Meminta Custom Name dari CEO.
- Mendukung pengisian Job Title dan Department.
- Menyediakan seluruh bagian profil pada Bagian 4.
- Menyimpan profil sebagai draft sampai persyaratan aktivasi dipenuhi.
- Tidak mengklaim agent memiliki kemampuan atau integrasi yang belum dibangun.

### 5.2 Edit Agent

CEO dapat mengubah bagian profil yang dapat diedit, termasuk Custom Name, Job Title, Department, Mission, Responsibilities, SOP, KPI, prompt, dan konfigurasi lainnya. Agent ID tidak dapat diedit.

Perubahan permission dan prompt harus dicatat dalam Activity Logs dan mengikuti otoritas CEO.

### 5.3 Rename Agent

Rename mengubah Custom Name saja, kecuali CEO secara terpisah mengedit field lain. Agent ID tetap sama. Sistem mencatat nama sebelum dan sesudah perubahan beserta waktu dan pelaku perubahan.

### 5.4 Deactivate / Activate

**Deactivate** menonaktifkan agent tanpa mengarsipkannya.

- Agent tidak menerima task baru.
- Profil dan riwayat tetap tersedia di direktori Inactive Agents.
- Task aktif harus diselesaikan, ditahan, atau dialihkan sesuai keputusan CEO.
- CEO dapat mengaktifkan kembali agent.
- Aktivasi kembali tidak boleh menghapus atau mengubah riwayat lama.

**Activate** mengembalikan agent nonaktif ke status aktif setelah pemeriksaan kelengkapan profil dan permission.

### 5.5 Archive / Restore (Soft Delete)

**Archive** adalah penghapusan lunak yang dapat dipulihkan.

- Agent dikeluarkan dari daftar agent aktif dan tidak menerima task baru.
- Profil lengkap, konfigurasi, dan relasi historis tetap dipertahankan.
- Agent tampil di Archived Agents.
- Task aktif harus diselesaikan, ditahan, atau dialihkan sebelum pengarsipan final.
- CEO dapat melakukan Restore.
- Restore mengembalikan profil ke status nonaktif secara default; aktivasi kembali dilakukan sebagai tindakan terpisah setelah pemeriksaan.

### 5.6 Hard Delete (Permanent Removal)

Hard Delete adalah penghapusan permanen profil agent dan konfigurasi operasionalnya dari sistem aktif.

Syarat dan perlindungan:

1. Hanya CEO yang dapat menjalankan Hard Delete.
2. Sistem wajib menampilkan peringatan permanen dan meminta konfirmasi eksplisit kedua.
3. Agent tidak boleh memiliki task aktif yang belum diselesaikan, dibatalkan, atau dialihkan.
4. Profil dan konfigurasi agent dihapus dari penyimpanan aktif.
5. Agent ID tidak boleh digunakan kembali.
6. Riwayat project, task yang telah terjadi, output, transaksi, dan audit log tidak boleh ikut terhapus atau rusak.
7. Referensi historis harus tetap dapat dibaca dengan snapshot identitas saat kejadian (minimal Agent ID, Custom Name saat itu, dan Job Title saat itu jika tersedia).
8. Hard Delete tidak boleh menghapus file bersama, output milik proyek, data pelanggan, atau data agent lain.
9. Jika integritas referensi historis tidak dapat dijaga, sistem harus menolak Hard Delete dan meminta penyelesaian teknis yang aman.
10. Hard Delete tidak boleh diklaim berhasil sebelum hasil penghapusan profil diverifikasi.

## 6. Lifecycle status

Lifecycle status minimum:

| Status | Makna | Task baru |
|---|---|---|
| DRAFT | Profil sedang dibuat / belum lengkap | Tidak |
| ACTIVE | Agent aktif dan memenuhi syarat operasional | Ya, jika runtime tersedia |
| INACTIVE | Dinonaktifkan, tetapi masih di direktori | Tidak |
| ARCHIVED | Soft delete; tersimpan dalam arsip | Tidak |
| HARD DELETED | Profil operasional dihapus permanen; hanya jejak historis yang tersisa | Tidak |

Status lifecycle tidak boleh dicampur dengan status task, status runtime, atau status kelengkapan profil.

## 7. Agent Directory dan tampilan ADC HQ

Menu Agents harus menyediakan pemisahan tampilan:

- Active Agents.
- Draft Agents.
- Inactive Agents.
- Archived Agents.
- Add New Agent.

Aksi pada profil ditampilkan sesuai status dan otoritas CEO:

- Edit Profile.
- Rename.
- Activate.
- Deactivate.
- Archive.
- Restore.
- Hard Delete.

Hard Delete harus ditempatkan sebagai tindakan berisiko tinggi, terpisah dari tindakan rutin.

## 8. Department dan skala organisasi

- Sistem harus mendukung penambahan agent di luar 12 agent awal.
- Tidak ada batas organisasi tetap sebanyak 12 agent.
- Agent dapat ditempatkan pada departemen yang tersedia.
- Pengembangan berikutnya dapat mendukung pembuatan departemen baru dan pemindahan agent antar-departemen.
- Batas teknis nyata tetap bergantung pada kapasitas hosting, database, model, dan kuota layanan. Tidak boleh menjanjikan kapasitas tak terbatas atau mengabaikan free-tier limits.

## 9. Integritas data dan audit

Activity Logs sekurang-kurangnya mencatat:

- Agent dibuat.
- Profil diedit.
- Custom Name diubah.
- Job Title atau Department diubah.
- Permission atau prompt diubah.
- Agent diaktifkan atau dinonaktifkan.
- Agent diarsipkan atau dipulihkan.
- Hard Delete diminta, dikonfirmasi, ditolak, atau berhasil.
- Task dialihkan sebagai bagian dari lifecycle transition.

Catatan log mencakup Agent ID, snapshot identitas relevan, jenis tindakan, waktu, pelaku, dan hasil tindakan. Log historis tidak boleh dihapus hanya karena profil agent dihapus.

## 10. Kriteria penerimaan (Acceptance Criteria)

Spesifikasi dianggap terimplementasi dan teruji hanya jika pengujian membuktikan bahwa:

1. CEO dapat membuat agent baru dengan Agent ID unik dan berurutan dari nomor tertinggi yang pernah diterbitkan.
2. CEO dapat menentukan Custom Name bebas tanpa pilihan preset.
3. CEO dapat mengubah Custom Name tanpa mengubah Agent ID.
4. Nama duplikat memberi peringatan tetapi tetap dapat disimpan.
5. Profil agent baru menyediakan seluruh 14 bagian standar.
6. Profil draft yang belum memenuhi syarat tidak menerima task.
7. CEO dapat mengedit profil dan melihat perubahan tercatat.
8. CEO dapat Deactivate dan Activate agent.
9. CEO dapat Archive dan Restore agent.
10. Agent archived tidak menerima task baru.
11. Hard Delete meminta konfirmasi khusus CEO.
12. Hard Delete ditolak jika masih ada task aktif yang belum ditangani.
13. Hard Delete menghapus profil/config aktif tanpa merusak referensi historis.
14. Agent ID baru selalu melanjutkan nomor urut tertinggi yang pernah diterbitkan; ID lama tidak dapat digunakan kembali meski diarsipkan atau dihapus permanen.
15. Alokasi Agent ID aman terhadap dua permintaan pembuatan bersamaan melalui atomic allocator dan unique constraint backend.
16. Activity Logs merekam seluruh tindakan lifecycle penting.
17. Direktori agent menampilkan kategori status dengan benar.
18. Tampilan dan alur operasional dapat digunakan melalui Android.
19. Tidak ada billing atau layanan berbayar yang diaktifkan tanpa persetujuan CEO.

## 11. Batas implementasi dan dependensi

Dokumen ini adalah spesifikasi kebutuhan, bukan bukti implementasi. Kemampuan penuh membutuhkan backend dan database persisten, authentication, RBAC yang benar-benar ditegakkan di server, Activity Logs persisten, serta integrasi dengan task/project management dan agent runtime.

Sebelum dependensi tersebut tersedia dan diuji:

- UI atau interaksi lokal tidak boleh disebut sebagai lifecycle management terintegrasi.
- Perubahan di browser tidak boleh diasumsikan tersinkron antarperangkat.
- Agent directory tidak boleh disebut live AI runtime.
- Hard Delete tidak boleh diaktifkan jika perlindungan relasi historis belum tersedia.

## 12. Keputusan yang dipertahankan

- 12 agent awal tetap dipertahankan sebagai formasi awal.
- Jumlah agent dapat berkembang secara dinamis.
- Custom Name sepenuhnya ditentukan CEO.
- Agent ID bersifat permanen dan tidak dapat digunakan ulang.
- Soft Delete melalui Archive/Restore dan Deactivate/Activate tersedia.
- Hard Delete tersedia sebagai tindakan permanen dengan konfirmasi CEO dan perlindungan data historis.
- Profil agent baru harus mengikuti standar dokumentasi lengkap.
- CEO memegang otoritas final.
- Spesifikasi ini tidak mengubah baseline RBAC v0.1 atau Technical Architecture TA-001 v0.1 secara spekulatif.

---

## 13. Status pekerjaan

| Item | Status |
|---|---|
| Kebutuhan Dynamic Agent Management | APPROVED oleh CEO dalam percakapan |
| Custom Agent Naming | APPROVED oleh CEO dalam percakapan |
| Spesifikasi formal ADC-HQ-DAM-001 v1.1 | UPDATED dalam dokumen ini; sequential ID rule ditambahkan |
| Implementasi frontend local prototype | MERGED TO MAIN; syntax and allocator logic validated; deployment/browser QA pending |
| Backend / database lifecycle & atomic ID allocator | NOT IMPLEMENTED |
| Authentication / RBAC enforcement | NOT VERIFIED |
| Hard Delete | LOCKED pending backend historical-integrity safeguards |
| Agent runtime integration | NOT IMPLEMENTED |
| Acceptance testing | NOT STARTED |

**Catatan:** Persetujuan CEO atas kebutuhan tidak sama dengan persetujuan atas implementasi yang belum dibuat. Dokumen ini tidak mengubah status teknis aplikasi yang sudah tercatat pada checkpoint proyek.
