// Sesuaikan dengan port backend kamu (default di panduan ini adalah 3000)
const API_URL = 'http://localhost:3000/api/notes';

// Fungsi untuk Mengambil dan Menampilkan Catatan
async function fetchNotes() {
    try {
        const res = await fetch(API_URL);
        const json = await res.json();
        const list = document.getElementById('notesList');
        
        list.innerHTML = ''; // Kosongkan daftar sebelum diisi ulang
        
        json.data.forEach(note => {
            // Ubah format tanggal agar lebih enak dibaca
            const tanggal = new Date(note.tanggal_dibuat).toLocaleString('id-ID');
            
            list.innerHTML += `
                <div class="note-card">
                    <h3>${note.judul}</h3>
                    <p>${note.isi}</p>
                    <small>🕒 ${tanggal}</small>
                    <div>
                        <button class="btn-edit" onclick="editNote(${note.id}, '${note.judul.replace(/'/g, "\\'")}', '${note.isi.replace(/'/g, "\\'")}')">Edit</button>
                        <button class="btn-delete" onclick="deleteNote(${note.id})">Hapus</button>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error('Gagal mengambil data:', error);
    }
}

// Fungsi untuk Menambah atau Memperbarui Catatan
async function saveNote() {
    const id = document.getElementById('noteId').value;
    const judul = document.getElementById('judul').value;
    const isi = document.getElementById('isi').value;
    
    // Validasi input kosong
    if (!judul || !isi) {
        alert("Judul dan isi catatan tidak boleh kosong!");
        return;
    }
    
    // Tentukan apakah ini proses tambah (POST) atau edit (PUT)
    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    try {
        await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ judul, isi })
        });

        // Kosongkan form setelah berhasil disimpan
        document.getElementById('noteId').value = '';
        document.getElementById('judul').value = '';
        document.getElementById('isi').value = '';
        
        // Refresh daftar catatan
        fetchNotes();
    } catch (error) {
        console.error('Gagal menyimpan data:', error);
    }
}

// Fungsi untuk menyiapkan data di form saat tombol Edit ditekan
function editNote(id, judul, isi) {
    document.getElementById('noteId').value = id;
    document.getElementById('judul').value = judul;
    document.getElementById('isi').value = isi;
}

// Fungsi untuk Menghapus Catatan
async function deleteNote(id) {
    if (confirm('Apakah kamu yakin ingin menghapus catatan ini?')) {
        try {
            await fetch(`${API_URL}/${id}`, { 
                method: 'DELETE' 
            });
            // Refresh daftar catatan
            fetchNotes();
        } catch (error) {
            console.error('Gagal menghapus data:', error);
        }
    }
}

// Panggil fungsi fetchNotes() saat halaman web pertama kali dimuat
fetchNotes();