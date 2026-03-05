interface Buku {
	id: number;
	judul: string;
	tersedia: boolean;
}

interface User {
	nama: string;
	statusMember: boolean;
}

const buku = [
	{
		id: 1,
		judul: "book1",
		tersedia: true,
	},
	{
		id: 2,
		judul: "book2",
		tersedia: true,
	},
	{
		id: 3,
		judul: "book3",
		tersedia: false,
	},
];

const user = [
	{
		nama: "arbi",
		statusMember: true,
	},
	{
		nama: "amar",
		statusMember: false,
	},
];

const cekKetersedian = function (id: number): Promise<Buku> {
	return new Promise((resolve, reject) => {
		const bukuByid = buku.find((item) => item.id === id);

		if (!bukuByid) {
			reject("Buku tidak ditemukan");
		}

		if (bukuByid?.tersedia) {
			console.log(`Buku ${bukuByid.judul} tersedia`);
			resolve(bukuByid);
		} else {
			reject("Buku sedang dipinjam");
		}
	});
};

const prosesPeminjaman = function (status: boolean): Promise<User> {
	return new Promise((resolve, reject) => {
		const foundUser = user.find((u) => u.statusMember === status);

		if (!foundUser) {
			reject("User tidak ditemukan");
			return;
		}

		if (foundUser.statusMember) {
			console.log(`Akses diberikan untuk ${foundUser.nama}`);
			resolve(foundUser);
		} else {
			reject("Hanya untuk member");
		}
	});
};

// Panggil cekKetersediaan(id).
// Gunakan .then() pertama untuk menerima hasil buku, lalu di dalamnya panggil (return) prosesPeminjaman(user).
// Gunakan .then() kedua untuk menerima hasil verifikasi member. Di sini, gunakan Spread Operator untuk menggabungkan data buku dan user ke dalam satu objek logPeminjaman.
// Gunakan .catch() di bagian paling akhir untuk menangkap error dari fungsi mana pun yang gagal.

// cekKetersedian(buku[1].id)
// 	.then((hasilBuku) => {
// 		console.log(hasilBuku);
// 		return prosesPeminjaman(user[0].statusMember).then((hasilUser) => {
// 			return { hasilBuku, hasilUser };
// 		});
// 	})
// 	.then(({ hasilBuku, hasilUser }) => {
// 		const logPeminjaman = {
// 			...hasilBuku,
// 			...hasilUser,
// 		};
// 		console.log("🚀 ~ logPeminjaman:", logPeminjaman);
// 	})
// 	.catch((error) => console.log("Error: ", error));

console.log("Async/await");
async function jalankanProsedurPinjam() {
	try {
		const foundBuku = await cekKetersedian(buku[0].id);
		const foundUser = await prosesPeminjaman(user[1].statusMember);

		const logPeminjaman = {
			...foundBuku,
			...foundUser,
		};
		console.log("🚀 ~ logPeminjaman:", logPeminjaman);
	} catch (error) {
		console.error("Error: ", error);
	}
}

jalankanProsedurPinjam();
