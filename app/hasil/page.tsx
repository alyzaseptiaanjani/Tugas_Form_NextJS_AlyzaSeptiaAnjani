"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, ChangeEvent, FormEvent } from "react";

interface FormData {
  nama: string;
  email: string;
  password: string;
}

export default function HasilPage() {
  const router = useRouter();
  const params = useSearchParams();

  const [isEditing, setIsEditing] = useState(false);
  const [data, setData] = useState<FormData>({
    nama: params.get("nama") || "",
    email: params.get("email") || "",
    password: params.get("password") || "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-[400px]">
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Hasil Registrasi
        </h1>

        {!isEditing ? (
          <div className="space-y-4">
            <div>
              <p className="font-semibold text-gray-700">Nama Lengkap</p>
              <p>{data.nama}</p>
            </div>

            <div>
              <p className="font-semibold text-gray-700">Email</p>
              <p>{data.email}</p>
            </div>

            <div>
              <p className="font-semibold text-gray-700">Password</p>
              <p>{data.password}</p>
            </div>

            <button
              onClick={() => setIsEditing(true)}
              className="w-full mt-2 py-3 rounded-lg text-white font-semibold 
                         bg-gradient-to-r from-blue-500 to-indigo-500
                         hover:from-blue-600 hover:to-indigo-600 transition-all"
            >
              Edit Data
            </button>

            <button
              onClick={() => router.push("/")}
              className="w-full py-3 rounded-lg text-gray-700 font-semibold 
                         border border-gray-300 hover:bg-gray-100 transition-all"
            >
              Kembali ke Form Awal
            </button>
          </div>
        ) : (
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <div className="flex flex-col">
              <label className="font-medium text-gray-700 mb-1">Nama Lengkap</label>
              <input
                type="text"
                name="nama"
                value={data.nama}
                onChange={handleChange}
                className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <div className="flex flex-col">
              <label className="font-medium text-gray-700 mb-1">Email</label>
              <input
                type="text"
                name="email"
                value={data.email}
                onChange={handleChange}
                className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <div className="flex flex-col">
              <label className="font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={data.password}
                onChange={handleChange}
                className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 rounded-lg text-white font-semibold 
                         bg-gradient-to-r from-blue-500 to-indigo-500
                         hover:from-blue-600 hover:to-indigo-600 transition-all"
            >
              Simpan Perubahan
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="w-full py-3 rounded-lg text-gray-700 font-semibold 
                         border border-gray-300 hover:bg-gray-100 transition-all"
            >
              Batal
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
