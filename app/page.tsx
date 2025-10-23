"use client";
import { useState, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";

interface UserForm {
  nama: string;
  email: string;
  password: string;
}

export default function Page() {
  const router = useRouter();
  const [formData, setFormData] = useState<UserForm>({
    nama: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<Partial<UserForm>>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // hapus error saat user mengetik
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const newErrors: Partial<UserForm> = {};
    if (!formData.nama) newErrors.nama = "Nama wajib diisi.";
    else if (/\d/.test(formData.nama)) newErrors.nama = "Nama tidak boleh mengandung angka.";
    if (!formData.email) newErrors.email = "Email wajib diisi.";
    else if (!formData.email.includes("@")) newErrors.email = "Alamat Email harus mengandung '@'.";
    if (!formData.password) newErrors.password = "Password wajib diisi.";
    else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-={}[\]|\\:;"'<>,.?/~`])/.test(formData.password)
    )
  newErrors.password =
    "Password harus mengandung huruf besar, kecil, angka, dan simbol.";


    setErrors(newErrors);

    // Jika ada error, hentikan submit
    if (Object.keys(newErrors).length > 0) return;

    const params = new URLSearchParams({
     nama: formData.nama,
     email: formData.email,
     password: formData.password,
    }).toString();
    router.push(`/hasil?${params}`);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-[400px]">
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Form Registrasi
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Nama Lengkap */}
          <div className="flex flex-col">
            <label className="font-bold text-gray-700">Nama Lengkap</label>
            <input
              type="text"
              name="nama"
              placeholder="Masukkan nama lengkap"
              value={formData.nama}
              onChange={handleChange}
              className={`text-sm border p-2 rounded focus:outline-none ${
                errors.nama ? "border-red-400" : "border-gray-300"
              }`}
            />
            {errors.nama && (
              <span className="text-red-500 text-sm">{errors.nama}</span>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="font-bold text-gray-700">Email</label>
            <input
              type="text"
              name="email"
              placeholder="Masukkan email aktif"
              value={formData.email}
              onChange={handleChange}
              className={`text-sm border p-2 rounded focus:outline-none ${
                errors.email ? "border-red-400" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <span className="text-red-500 text-sm mt-1">{errors.email}</span>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className="font-bold text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Masukkan password"
              value={formData.password}
              onChange={handleChange}
              className={`text-sm border p-2 rounded focus:outline-none ${
                errors.password ? "border-red-400" : "border-gray-300"
              }`}
            />
            {errors.password && (
              <span className="text-red-500 text-sm mt-1">
                {errors.password}
              </span>
            )}
          </div>

          {/* Tombol */}
          <button
            type="submit"
            className="mt-1 py-2 rounded-lg text-white font-semibold 
                       bg-gradient-to-r from-blue-500 to-indigo-500
                       hover:from-blue-600 hover:to-indigo-600 transition-all"
          >
            Daftar Sekarang
          </button>
        </form>
      </div>
    </div>
  );
}
